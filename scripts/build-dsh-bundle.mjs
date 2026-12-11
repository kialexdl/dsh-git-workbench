import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const libDir = path.join(rootDir, 'lib');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const pkgId = pkg.name;

const prebuiltHost = path.join(libDir, 'index.js');
const prebuiltClient = path.join(libDir, 'client.js');

let esbuild;
let compileTailwind;
let Scanner;

try {
  ({ default: esbuild } = await import('esbuild'));
  ({ compile: compileTailwind } = await import('@tailwindcss/node'));
  ({ Scanner } = await import('@tailwindcss/oxide'));
} catch (err) {
  if (fs.existsSync(prebuiltHost) && fs.existsSync(prebuiltClient)) {
    console.log(
      `[build-dsh-bundle] Dev build tools absent in install environment; keeping prebuilt lib/index.js & lib/client.js.`
    );
    process.exit(0);
  }
  throw err;
}

/**
 * Splits a CSS selector list by top-level commas (respecting brackets, parens, quotes, and escapes).
 */
function splitSelectors(selectorText) {
  const parts = [];
  let current = '';
  let parenDepth = 0;
  let bracketDepth = 0;
  let quote = null;

  for (let i = 0; i < selectorText.length; i++) {
    const ch = selectorText[i];
    if (ch === '\\' && i + 1 < selectorText.length) {
      current += ch + selectorText[i + 1];
      i++;
      continue;
    }
    if (quote) {
      current += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    if (ch === ',' && parenDepth === 0 && bracketDepth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/**
 * Rewrites a single selector so it only matches inside `scopeClass` (or on `scopeClass` itself),
 * preventing any global style leakage into the DSH Desktop host UI while guaranteeing
 * higher specificity than host element defaults.
 */
function scopeSingleSelector(sel, scopeClass) {
  const trimmed = sel.trim();
  if (!trimmed) return '';
  if (trimmed.includes(scopeClass)) return trimmed;

  // Map :root / :host / html / body variable declarations directly onto the workbench root container
  if (/^(:root|:host|html|body)$/i.test(trimmed)) {
    return scopeClass;
  }

  // Universal / pseudo-element resets from Tailwind @layer properties
  if (trimmed === '*' || trimmed === ':before' || trimmed === ':after' || trimmed === '::before' || trimmed === '::after') {
    const target = trimmed === '*' ? '*' : trimmed.startsWith('::') ? trimmed : `:${trimmed}`;
    return `${scopeClass} ${target}, ${scopeClass}${target === '*' ? '' : target}`;
  }
  if (trimmed === '::backdrop') {
    return `${scopeClass} ::backdrop`;
  }

  // Class, attribute, id, or pseudo selectors may sit on the root element itself OR any descendant
  if (
    trimmed.startsWith('.') ||
    trimmed.startsWith('[') ||
    trimmed.startsWith(':') ||
    trimmed.startsWith('#')
  ) {
    return `${scopeClass}${trimmed}, ${scopeClass} ${trimmed}`;
  }

  return `${scopeClass} ${trimmed}`;
}

function scopeSelectorList(selectorText, scopeClass) {
  const seen = new Set();
  const out = [];
  for (const part of splitSelectors(selectorText)) {
    const rewritten = scopeSingleSelector(part, scopeClass);
    for (const piece of splitSelectors(rewritten)) {
      if (!seen.has(piece)) {
        seen.add(piece);
        out.push(piece);
      }
    }
  }
  return out.join(',');
}

/**
 * Brace-aware CSS transformer that scopes all rules from Tailwind v4 to `scopeClass`,
 * strips/unwraps `@layer` blocks (avoiding @scope/@layer incompatibilities in DSH Desktop),
 * and keeps `@keyframes` / `@property` top-level.
 */
function scopeTailwindCss(css, scopeClass) {
  let i = 0;
  const len = css.length;
  let result = '';

  const skipWhitespaceAndComments = () => {
    while (i < len) {
      if (/\s/.test(css[i])) {
        i++;
        continue;
      }
      if (css[i] === '/' && css[i + 1] === '*') {
        const end = css.indexOf('*/', i + 2);
        i = end === -1 ? len : end + 2;
        continue;
      }
      break;
    }
  };

  const readBalancedBlock = () => {
    // Assumes css[i] === '{'
    i++; // consume '{'
    const start = i;
    let depth = 1;
    let quote = null;
    while (i < len && depth > 0) {
      const ch = css[i];
      if (ch === '\\' && i + 1 < len) {
        i += 2;
        continue;
      }
      if (quote) {
        if (ch === quote) quote = null;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        i++;
        continue;
      }
      if (ch === '/' && css[i + 1] === '*') {
        const end = css.indexOf('*/', i + 2);
        i = end === -1 ? len : end + 2;
        continue;
      }
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      i++;
    }
    return css.slice(start, depth === 0 ? i - 1 : i);
  };

  while (i < len) {
    skipWhitespaceAndComments();
    if (i >= len) break;

    // Read prelude up to '{' or ';'
    const preludeStart = i;
    let quote = null;
    let parenDepth = 0;
    let delimiter = '';
    while (i < len) {
      const ch = css[i];
      if (ch === '\\' && i + 1 < len) {
        i += 2;
        continue;
      }
      if (quote) {
        if (ch === quote) quote = null;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        i++;
        continue;
      }
      if (ch === '/' && css[i + 1] === '*') {
        const end = css.indexOf('*/', i + 2);
        i = end === -1 ? len : end + 2;
        continue;
      }
      if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      if ((ch === '{' || ch === ';') && parenDepth === 0) {
        delimiter = ch;
        break;
      }
      i++;
    }

    const prelude = css.slice(preludeStart, i).trim();

    if (delimiter === ';') {
      i++; // consume ';'
      // Drop bare `@layer properties;` declarations so CSS works cleanly everywhere
      if (!/^@layer\b/i.test(prelude) && !/^@charset\b/i.test(prelude) && prelude) {
        result += `${prelude};`;
      }
      continue;
    }

    if (delimiter !== '{') {
      break;
    }

    const body = readBalancedBlock();

    if (prelude.startsWith('@')) {
      const atName = prelude.match(/^@([a-z-]+)/i)?.[1]?.toLowerCase() ?? '';
      if (atName === 'layer') {
        // Unwrap @layer blocks while scoping their contents
        result += scopeTailwindCss(body, scopeClass);
      } else if (atName === 'media' || atName === 'supports' || atName === 'container') {
        result += `${prelude}{${scopeTailwindCss(body, scopeClass)}}`;
      } else {
        // Keep @keyframes, @property, @font-face intact at top-level
        result += `${prelude}{${body}}`;
      }
    } else {
      const scopedPrelude = scopeSelectorList(prelude, scopeClass);
      if (scopedPrelude) {
        result += `${scopedPrelude}{${body}}`;
      }
    }
  }

  return result;
}

fs.mkdirSync(libDir, { recursive: true });

// 1. Build Host Cordis plugin (lib/index.js) — zero external npm runtime deps (only node:* built-ins)
await esbuild.build({
  entryPoints: [path.join(rootDir, 'src/dsh/host.ts')],
  outfile: prebuiltHost,
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  sourcemap: true,
  external: ['@deepseek-ai/*'],
  banner: {
    js: '// DSH Host Cordis Plugin Entry (generated by scripts/build-dsh-bundle.mjs)\n',
  },
});

// 2. Compile and strictly scope Tailwind v4 CSS to `.dsh-git-workbench-root`
const clientCssPath = path.join(rootDir, 'src/dsh/client.css');
const clientCssSource = fs.readFileSync(clientCssPath, 'utf8');
const compiler = await compileTailwind(clientCssSource, {
  base: path.dirname(clientCssPath),
  onDependency() {},
});
const scanner = new Scanner({
  sources: [{ base: path.join(rootDir, 'src'), pattern: '**/*.{ts,tsx}', negated: false }],
});
const candidates = scanner.scan();
const rawCss = compiler.build(candidates);
const scopedRawCss = scopeTailwindCss(rawCss, '.dsh-git-workbench-root');
const minifiedCss = (
  await esbuild.transform(scopedRawCss, {
    loader: 'css',
    minify: true,
  })
).code;

// 3. Build Browser Client plugin inside DSH window.__ModuleLoader__.load envelope (lib/client.js)
const clientResult = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src/dsh/client.tsx')],
  bundle: true,
  write: false,
  platform: 'browser',
  format: 'cjs',
  target: 'es2022',
  jsx: 'automatic',
  minify: false,
  sourcemap: false,
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    'react-dom/client',
    '@deepseek-ai/cordis',
    '@deepseek-ai/dsh-client-ui-slots',
  ],
  plugins: [
    {
      name: 'dsh-inline-scoped-css',
      setup(build) {
        build.onResolve({ filter: /\.css(\?inline)?$/ }, (args) => ({
          path: path.resolve(args.resolveDir, args.path.replace(/\?inline$/, '')),
          namespace: 'dsh-scoped-css',
        }));
        build.onLoad({ filter: /.*/, namespace: 'dsh-scoped-css' }, () => ({
          contents: `export default ${JSON.stringify(minifiedCss)};`,
          loader: 'js',
        }));
      },
    },
  ],
});

const clientCjsCode = clientResult.outputFiles[0].text;
const wrappedClientBundle = [
  `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkgId)}, factory: (require) => {`,
  'var module = { exports: {} }; var exports = module.exports;',
  clientCjsCode,
  `return module.exports; }, meta: () => ({ stylesheets: { "src/dsh/client.css": { text: () => ${JSON.stringify(
    minifiedCss
  )} } } }) });`,
  '',
].join('\n');

fs.writeFileSync(prebuiltClient, wrappedClientBundle, 'utf8');

console.log(
  `Built DSH bundle (${pkgId}): lib/index.js + lib/client.js (${(
    Buffer.byteLength(wrappedClientBundle) / 1024
  ).toFixed(1)} KB, scoped CSS ${(Buffer.byteLength(minifiedCss) / 1024).toFixed(1)} KB)`
);
