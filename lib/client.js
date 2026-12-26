window.__ModuleLoader__.load({ id: "dsh-git-workbench", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/dsh/client.tsx
var client_exports = {};
__export(client_exports, {
  GIT_WORKBENCH_ID: () => GIT_WORKBENCH_ID,
  GIT_WORKBENCH_KIND: () => GIT_WORKBENCH_KIND,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react15 = require("react");

// src/App.tsx
var import_react14 = require("react");

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var import_react2 = require("react");

// node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};

// node_modules/lucide-react/dist/esm/Icon.js
var import_react = require("react");

// node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/lucide-react/dist/esm/Icon.js
var Icon = (0, import_react.forwardRef)(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => (0, import_react.createElement)(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component2 = (0, import_react2.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component2.displayName = toPascalCase(iconName);
  return Component2;
};

// node_modules/lucide-react/dist/esm/icons/archive.js
var __iconNode = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
];
var Archive = createLucideIcon("archive", __iconNode);

// node_modules/lucide-react/dist/esm/icons/arrow-down.js
var __iconNode2 = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
];
var ArrowDown = createLucideIcon("arrow-down", __iconNode2);

// node_modules/lucide-react/dist/esm/icons/arrow-left.js
var __iconNode3 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
var ArrowLeft = createLucideIcon("arrow-left", __iconNode3);

// node_modules/lucide-react/dist/esm/icons/arrow-right.js
var __iconNode4 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
var ArrowRight = createLucideIcon("arrow-right", __iconNode4);

// node_modules/lucide-react/dist/esm/icons/arrow-up.js
var __iconNode5 = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
];
var ArrowUp = createLucideIcon("arrow-up", __iconNode5);

// node_modules/lucide-react/dist/esm/icons/check.js
var __iconNode6 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
var Check = createLucideIcon("check", __iconNode6);

// node_modules/lucide-react/dist/esm/icons/chevron-down.js
var __iconNode7 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
var ChevronDown = createLucideIcon("chevron-down", __iconNode7);

// node_modules/lucide-react/dist/esm/icons/chevron-left.js
var __iconNode8 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
var ChevronLeft = createLucideIcon("chevron-left", __iconNode8);

// node_modules/lucide-react/dist/esm/icons/chevron-right.js
var __iconNode9 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
var ChevronRight = createLucideIcon("chevron-right", __iconNode9);

// node_modules/lucide-react/dist/esm/icons/chevrons-down-up.js
var __iconNode10 = [
  ["path", { d: "m7 20 5-5 5 5", key: "13a0gw" }],
  ["path", { d: "m7 4 5 5 5-5", key: "1kwcof" }]
];
var ChevronsDownUp = createLucideIcon("chevrons-down-up", __iconNode10);

// node_modules/lucide-react/dist/esm/icons/chevrons-up-down.js
var __iconNode11 = [
  ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
  ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
];
var ChevronsUpDown = createLucideIcon("chevrons-up-down", __iconNode11);

// node_modules/lucide-react/dist/esm/icons/circle-alert.js
var __iconNode12 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
var CircleAlert = createLucideIcon("circle-alert", __iconNode12);

// node_modules/lucide-react/dist/esm/icons/circle-check.js
var __iconNode13 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
var CircleCheck = createLucideIcon("circle-check", __iconNode13);

// node_modules/lucide-react/dist/esm/icons/circle-x.js
var __iconNode14 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
var CircleX = createLucideIcon("circle-x", __iconNode14);

// node_modules/lucide-react/dist/esm/icons/columns-2.js
var __iconNode15 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M12 3v18", key: "108xh3" }]
];
var Columns2 = createLucideIcon("columns-2", __iconNode15);

// node_modules/lucide-react/dist/esm/icons/copy.js
var __iconNode16 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
var Copy = createLucideIcon("copy", __iconNode16);

// node_modules/lucide-react/dist/esm/icons/download.js
var __iconNode17 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
var Download = createLucideIcon("download", __iconNode17);

// node_modules/lucide-react/dist/esm/icons/external-link.js
var __iconNode18 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
var ExternalLink = createLucideIcon("external-link", __iconNode18);

// node_modules/lucide-react/dist/esm/icons/file-code-2.js
var __iconNode19 = [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
  ["path", { d: "m9 18 3-3-3-3", key: "112psh" }]
];
var FileCode2 = createLucideIcon("file-code-2", __iconNode19);

// node_modules/lucide-react/dist/esm/icons/file-diff.js
var __iconNode20 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M9 10h6", key: "9gxzsh" }],
  ["path", { d: "M12 13V7", key: "h0r20n" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }]
];
var FileDiff = createLucideIcon("file-diff", __iconNode20);

// node_modules/lucide-react/dist/esm/icons/folder-git-2.js
var __iconNode21 = [
  [
    "path",
    {
      d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",
      key: "1w6njk"
    }
  ],
  ["circle", { cx: "13", cy: "12", r: "2", key: "1j92g6" }],
  ["path", { d: "M18 19c-2.8 0-5-2.2-5-5v8", key: "pkpw2h" }],
  ["circle", { cx: "20", cy: "19", r: "2", key: "1obnsp" }]
];
var FolderGit2 = createLucideIcon("folder-git-2", __iconNode21);

// node_modules/lucide-react/dist/esm/icons/folder-open.js
var __iconNode22 = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
];
var FolderOpen = createLucideIcon("folder-open", __iconNode22);

// node_modules/lucide-react/dist/esm/icons/folder-plus.js
var __iconNode23 = [
  ["path", { d: "M12 10v6", key: "1bos4e" }],
  ["path", { d: "M9 13h6", key: "1uhe8q" }],
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
];
var FolderPlus = createLucideIcon("folder-plus", __iconNode23);

// node_modules/lucide-react/dist/esm/icons/folder-search.js
var __iconNode24 = [
  [
    "path",
    {
      d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1",
      key: "1bw5m7"
    }
  ],
  ["path", { d: "m21 21-1.9-1.9", key: "1g2n9r" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }]
];
var FolderSearch = createLucideIcon("folder-search", __iconNode24);

// node_modules/lucide-react/dist/esm/icons/folder-tree.js
var __iconNode25 = [
  [
    "path",
    {
      d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "hod4my"
    }
  ],
  [
    "path",
    {
      d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
      key: "w4yl2u"
    }
  ],
  ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
  ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
];
var FolderTree = createLucideIcon("folder-tree", __iconNode25);

// node_modules/lucide-react/dist/esm/icons/folder.js
var __iconNode26 = [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
];
var Folder = createLucideIcon("folder", __iconNode26);

// node_modules/lucide-react/dist/esm/icons/funnel.js
var __iconNode27 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
var Funnel = createLucideIcon("funnel", __iconNode27);

// node_modules/lucide-react/dist/esm/icons/git-commit-horizontal.js
var __iconNode28 = [
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ["line", { x1: "3", x2: "9", y1: "12", y2: "12", key: "1dyftd" }],
  ["line", { x1: "15", x2: "21", y1: "12", y2: "12", key: "oup4p8" }]
];
var GitCommitHorizontal = createLucideIcon("git-commit-horizontal", __iconNode28);

// node_modules/lucide-react/dist/esm/icons/git-branch.js
var __iconNode29 = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
];
var GitBranch = createLucideIcon("git-branch", __iconNode29);

// node_modules/lucide-react/dist/esm/icons/git-fork.js
var __iconNode30 = [
  ["circle", { cx: "12", cy: "18", r: "3", key: "1mpf1b" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["path", { d: "M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9", key: "1uq4wg" }],
  ["path", { d: "M12 12v3", key: "158kv8" }]
];
var GitFork = createLucideIcon("git-fork", __iconNode30);

// node_modules/lucide-react/dist/esm/icons/git-merge.js
var __iconNode31 = [
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
];
var GitMerge = createLucideIcon("git-merge", __iconNode31);

// node_modules/lucide-react/dist/esm/icons/history.js
var __iconNode32 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
var History = createLucideIcon("history", __iconNode32);

// node_modules/lucide-react/dist/esm/icons/layers.js
var __iconNode33 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
var Layers = createLucideIcon("layers", __iconNode33);

// node_modules/lucide-react/dist/esm/icons/list.js
var __iconNode34 = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
];
var List = createLucideIcon("list", __iconNode34);

// node_modules/lucide-react/dist/esm/icons/loader-circle.js
var __iconNode35 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
var LoaderCircle = createLucideIcon("loader-circle", __iconNode35);

// node_modules/lucide-react/dist/esm/icons/minus.js
var __iconNode36 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
var Minus = createLucideIcon("minus", __iconNode36);

// node_modules/lucide-react/dist/esm/icons/package.js
var __iconNode37 = [
  [
    "path",
    {
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
];
var Package = createLucideIcon("package", __iconNode37);

// node_modules/lucide-react/dist/esm/icons/panel-left.js
var __iconNode38 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
];
var PanelLeft = createLucideIcon("panel-left", __iconNode38);

// node_modules/lucide-react/dist/esm/icons/pencil.js
var __iconNode39 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
var Pencil = createLucideIcon("pencil", __iconNode39);

// node_modules/lucide-react/dist/esm/icons/play.js
var __iconNode40 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
];
var Play = createLucideIcon("play", __iconNode40);

// node_modules/lucide-react/dist/esm/icons/plus.js
var __iconNode41 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
var Plus = createLucideIcon("plus", __iconNode41);

// node_modules/lucide-react/dist/esm/icons/refresh-cw.js
var __iconNode42 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
var RefreshCw = createLucideIcon("refresh-cw", __iconNode42);

// node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
var __iconNode43 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
var RotateCcw = createLucideIcon("rotate-ccw", __iconNode43);

// node_modules/lucide-react/dist/esm/icons/rows-3.js
var __iconNode44 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M21 9H3", key: "1338ky" }],
  ["path", { d: "M21 15H3", key: "9uk58r" }]
];
var Rows3 = createLucideIcon("rows-3", __iconNode44);

// node_modules/lucide-react/dist/esm/icons/search.js
var __iconNode45 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
var Search = createLucideIcon("search", __iconNode45);

// node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
var __iconNode46 = [
  ["path", { d: "M10 5H3", key: "1qgfaw" }],
  ["path", { d: "M12 19H3", key: "yhmn1j" }],
  ["path", { d: "M14 3v4", key: "1sua03" }],
  ["path", { d: "M16 17v4", key: "1q0r14" }],
  ["path", { d: "M21 12h-9", key: "1o4lsq" }],
  ["path", { d: "M21 19h-5", key: "1rlt1p" }],
  ["path", { d: "M21 5h-7", key: "1oszz2" }],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M8 12H3", key: "a7s4jb" }]
];
var SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode46);

// node_modules/lucide-react/dist/esm/icons/space.js
var __iconNode47 = [
  ["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1", key: "lt2kga" }]
];
var Space = createLucideIcon("space", __iconNode47);

// node_modules/lucide-react/dist/esm/icons/sparkles.js
var __iconNode48 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
var Sparkles = createLucideIcon("sparkles", __iconNode48);

// node_modules/lucide-react/dist/esm/icons/square-check-big.js
var __iconNode49 = [
  [
    "path",
    { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
  ],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
var SquareCheckBig = createLucideIcon("square-check-big", __iconNode49);

// node_modules/lucide-react/dist/esm/icons/square.js
var __iconNode50 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
var Square = createLucideIcon("square", __iconNode50);

// node_modules/lucide-react/dist/esm/icons/tag.js
var __iconNode51 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
var Tag = createLucideIcon("tag", __iconNode51);

// node_modules/lucide-react/dist/esm/icons/terminal.js
var __iconNode52 = [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
];
var Terminal = createLucideIcon("terminal", __iconNode52);

// node_modules/lucide-react/dist/esm/icons/trash-2.js
var __iconNode53 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
];
var Trash2 = createLucideIcon("trash-2", __iconNode53);

// node_modules/lucide-react/dist/esm/icons/triangle-alert.js
var __iconNode54 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
var TriangleAlert = createLucideIcon("triangle-alert", __iconNode54);

// node_modules/lucide-react/dist/esm/icons/upload.js
var __iconNode55 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
var Upload = createLucideIcon("upload", __iconNode55);

// node_modules/lucide-react/dist/esm/icons/x.js
var __iconNode56 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
var X = createLucideIcon("x", __iconNode56);

// src/api/gitBridge.ts
function getDshTransport() {
  return globalThis.__DSH_TRANSPORT__;
}
function createGitBridge(base = "/api", sessionId, viewId, revision) {
  const prefix = base.trim().replace(/\/+$/, "") || "/api";
  function apiUrl(routePath) {
    const url = prefix + routePath;
    if (!viewId || routePath === "/workspaces/resolve") return url;
    const query = new URLSearchParams({ view: viewId });
    if (sessionId) query.set("sid", sessionId);
    if (revision) query.set("revision", revision);
    return url + (routePath.includes("?") ? "&" : "?") + query.toString();
  }
  async function transportFetch(routePath, init) {
    const url = apiUrl(routePath);
    const transport = getDshTransport();
    const fetcher = transport?.fetch ? transport.fetch.bind(transport) : fetch;
    try {
      return await fetcher(url, {
        credentials: "include",
        ...init
      });
    } catch (err) {
      const msg = err?.message || String(err);
      if (/failed to fetch|networkerror|fetch failed/i.test(msg)) {
        throw new Error(`\u8BF7\u6C42\u670D\u52A1\u5931\u8D25 (${url}): ${msg}`);
      }
      throw err;
    }
  }
  async function apiJson(routePath, options) {
    const res = await transportFetch(routePath, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers ?? {} }
    });
    const rawText = await res.text().catch(() => "");
    let parsed = null;
    if (rawText.trim()) {
      try {
        const candidate = JSON.parse(rawText);
        if (candidate && typeof candidate === "object") {
          parsed = candidate;
        }
      } catch {
        parsed = null;
      }
    }
    if (!res.ok) {
      throw new Error(parsed?.error || `\u8BF7\u6C42\u5931\u8D25 (${res.status})`);
    }
    if (!parsed) {
      const contentType = res.headers.get("content-type") || "unknown";
      throw new Error(
        `\u540E\u7AEF\u63A5\u53E3\u8FD4\u56DE\u4E86\u975E JSON \u54CD\u5E94 (${routePath}, HTTP ${res.status}, ${contentType})\uFF0C\u8BF7\u786E\u8BA4 DSH \u63D2\u4EF6\u670D\u52A1\u7AEF\u8DEF\u7531\u5DF2\u6B63\u5E38\u52A0\u8F7D`
      );
    }
    return parsed;
  }
  return {
    getHealth: () => apiJson("/health"),
    browseFs: (dir) => apiJson(
      dir ? `/fs/browse?dir=${encodeURIComponent(dir)}` : "/fs/browse"
    ),
    getWorkspaces: () => apiJson("/workspaces"),
    scanWorkspace: (rootPath, scanDepth) => apiJson("/workspaces/scan", {
      method: "POST",
      body: JSON.stringify({ rootPath, scanDepth })
    }),
    resolveSessionWorkspace: (payload) => apiJson("/workspaces/resolve", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    initGitInWorkspace: (wsId) => apiJson(
      `/workspaces/${encodeURIComponent(wsId)}/init-git`,
      { method: "POST" }
    ),
    initDemoWorkspace: () => apiJson("/workspaces/demo-init", {
      method: "POST"
    }),
    bindWorkspace: (payload) => apiJson("/workspaces", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    activateWorkspace: (wsId) => apiJson(`/workspaces/${encodeURIComponent(wsId)}/activate`, {
      method: "POST"
    }),
    deleteWorkspace: (wsId) => apiJson(
      `/workspaces/${encodeURIComponent(wsId)}`,
      { method: "DELETE" }
    ),
    syncWorkspace: (wsId, repoIds) => apiJson(`/workspaces/${encodeURIComponent(wsId)}/sync`, {
      method: "POST",
      body: JSON.stringify({ repoIds })
    }),
    updateWorkspaceSettings: (wsId, autoFetchSec) => apiJson(`/workspaces/${encodeURIComponent(wsId)}/settings`, {
      method: "POST",
      body: JSON.stringify({ autoFetchSec })
    }),
    batchPullStream: async (wsId, payload, onEvent) => {
      const res = await transportFetch(
        `/workspaces/${encodeURIComponent(wsId)}/batch-pull`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, stream: true })
        }
      );
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `\u6279\u91CF\u62C9\u53D6\u8BF7\u6C42\u5931\u8D25 (${res.status})`);
      }
      if (!res.body) {
        throw new Error("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6D41\u5F0F\u54CD\u5E94\u8BFB\u53D6");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          try {
            onEvent(JSON.parse(trimmed));
          } catch {
          }
        }
      }
      if (buffer.trim()) {
        try {
          onEvent(JSON.parse(buffer.trim()));
        } catch {
        }
      }
    },
    batchCheckout: (wsId, payload) => apiJson(`/workspaces/${encodeURIComponent(wsId)}/batch-checkout`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    readRepoFile: (repoId, filePath, ref) => {
      const qs = new URLSearchParams({ path: filePath });
      if (ref) qs.set("ref", ref);
      return apiJson(
        `/repos/${encodeURIComponent(repoId)}/file?${qs.toString()}`
      );
    },
    fetchCommitFiles: (repoId, hash) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/commits/${encodeURIComponent(hash)}`
    ),
    fetchCommitFileDiff: (repoId, hash, filePath) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/commits/${encodeURIComponent(hash)}/diff?path=${encodeURIComponent(
        filePath
      )}`
    ),
    fetchStashFiles: (repoId, index) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/stashes/${index}`
    ),
    fetchStashFileDiff: (repoId, index, filePath) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/stashes/${index}/diff?path=${encodeURIComponent(
        filePath
      )}`
    ),
    fetchShelfFileDiff: (repoId, shelfId, filePath) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/shelves/${encodeURIComponent(shelfId)}/diff?path=${encodeURIComponent(
        filePath
      )}`
    ),
    fetchRepo: (repoId) => apiJson(`/repos/${encodeURIComponent(repoId)}/fetch`, {
      method: "POST"
    }),
    pullRepo: (repoId, strategy) => apiJson(`/repos/${encodeURIComponent(repoId)}/pull`, {
      method: "POST",
      body: JSON.stringify({ strategy })
    }),
    pushRepo: (repoId, payload) => apiJson(`/repos/${encodeURIComponent(repoId)}/push`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    stageFile: (repoId, filePath, staged) => apiJson(`/repos/${encodeURIComponent(repoId)}/stage`, {
      method: "POST",
      body: JSON.stringify({ filePath, staged })
    }),
    stageAll: (repoId, paths, staged) => apiJson(`/repos/${encodeURIComponent(repoId)}/stage-all`, {
      method: "POST",
      body: JSON.stringify({ paths, staged })
    }),
    applyHunk: (repoId, filePath, hunk, mode) => apiJson(`/repos/${encodeURIComponent(repoId)}/hunk`, {
      method: "POST",
      body: JSON.stringify({ filePath, hunk, mode })
    }),
    rollbackFile: (repoId, filePath, isUntracked) => apiJson(`/repos/${encodeURIComponent(repoId)}/rollback`, {
      method: "POST",
      body: JSON.stringify({ filePath, isUntracked })
    }),
    commit: (repoId, message, amend, filePaths, selection) => apiJson(`/repos/${encodeURIComponent(repoId)}/commit`, {
      method: "POST",
      body: JSON.stringify({ message, amend, filePaths, selection })
    }),
    reword: (repoId, payload) => apiJson(`/repos/${encodeURIComponent(repoId)}/reword`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    checkout: (repoId, payload) => apiJson(`/repos/${encodeURIComponent(repoId)}/checkout`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    deleteBranch: (repoId, branchName, force = false) => apiJson(`/repos/${encodeURIComponent(repoId)}/delete-branch`, {
      method: "POST",
      body: JSON.stringify({ branchName, force })
    }),
    addRemote: (repoId, name, url) => apiJson(`/repos/${encodeURIComponent(repoId)}/remotes`, {
      method: "POST",
      body: JSON.stringify({ name, url })
    }),
    mergeBranch: (repoId, sourceBranch) => apiJson(`/repos/${encodeURIComponent(repoId)}/merge`, {
      method: "POST",
      body: JSON.stringify({ sourceBranch })
    }),
    rebaseBranch: (repoId, targetBranch) => apiJson(`/repos/${encodeURIComponent(repoId)}/rebase`, {
      method: "POST",
      body: JSON.stringify({ targetBranch })
    }),
    cherryPick: (repoId, commitHash) => apiJson(`/repos/${encodeURIComponent(repoId)}/cherry-pick`, {
      method: "POST",
      body: JSON.stringify({ commitHash })
    }),
    interactiveRebase: (repoId, baseHash, items) => apiJson(`/repos/${encodeURIComponent(repoId)}/interactive-rebase`, {
      method: "POST",
      body: JSON.stringify({ baseHash, items })
    }),
    resetBranch: (repoId, commitHash, mode) => apiJson(`/repos/${encodeURIComponent(repoId)}/reset`, {
      method: "POST",
      body: JSON.stringify({ commitHash, mode })
    }),
    revertCommit: (repoId, commitHash) => apiJson(`/repos/${encodeURIComponent(repoId)}/revert`, {
      method: "POST",
      body: JSON.stringify({ commitHash })
    }),
    createTag: (repoId, commitHash, tagName) => apiJson(`/repos/${encodeURIComponent(repoId)}/tag`, {
      method: "POST",
      body: JSON.stringify({ commitHash, tagName })
    }),
    updateChangelist: (repoId, payload) => apiJson(`/repos/${encodeURIComponent(repoId)}/changelists`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    shelve: (repoId, payload) => apiJson(`/repos/${encodeURIComponent(repoId)}/shelve`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
    unshelve: (repoId, shelfId, keep = false) => apiJson(`/repos/${encodeURIComponent(repoId)}/unshelve`, {
      method: "POST",
      body: JSON.stringify({ shelfId, keep })
    }),
    deleteShelf: (repoId, shelfId) => apiJson(
      `/repos/${encodeURIComponent(repoId)}/shelves/${encodeURIComponent(shelfId)}`,
      { method: "DELETE" }
    ),
    saveStash: (repoId, message, includeUntracked, filePaths) => apiJson(`/repos/${encodeURIComponent(repoId)}/stash`, {
      method: "POST",
      body: JSON.stringify({ message, includeUntracked, filePaths })
    }),
    applyStash: (repoId, stashRef, pop) => apiJson(`/repos/${encodeURIComponent(repoId)}/stash/apply`, {
      method: "POST",
      body: JSON.stringify({ stashRef, pop })
    }),
    dropStash: (repoId, stashRef) => apiJson(`/repos/${encodeURIComponent(repoId)}/stash/drop`, {
      method: "POST",
      body: JSON.stringify({ stashRef })
    }),
    resolveConflict: (repoId, filePath, resolvedLines) => apiJson(`/repos/${encodeURIComponent(repoId)}/resolve-conflict`, {
      method: "POST",
      body: JSON.stringify({ filePath, resolvedLines })
    }),
    continueMergeOrRebase: (repoId) => apiJson(`/repos/${encodeURIComponent(repoId)}/continue`, {
      method: "POST"
    }),
    abortMergeOrRebase: (repoId) => apiJson(`/repos/${encodeURIComponent(repoId)}/abort`, {
      method: "POST"
    }),
    subscribeEvents: (onRepoChanged) => {
      const controller = new AbortController();
      let retry;
      let retryMs = 1e3;
      const listen = async () => {
        try {
          const res = await transportFetch("/events", {
            headers: { Accept: "text/event-stream" },
            signal: controller.signal,
            cache: "no-store"
          });
          if (!res.ok || !res.body) throw new Error("\u4E8B\u4EF6\u8BA2\u9605\u4E0D\u53EF\u7528");
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          while (!controller.signal.aborted) {
            const { value, done } = await reader.read();
            if (done) break;
            retryMs = 1e3;
            buffer += decoder.decode(value, { stream: true });
            const frames = buffer.split(/\r?\n\r?\n/);
            buffer = frames.pop() || "";
            for (const frame of frames) {
              if (!/^event: repo:changed\r?$/m.test(frame)) continue;
              const data = frame.match(/^data: (.+)$/m)?.[1];
              if (!data) continue;
              const event = JSON.parse(data);
              if (event.workspaceId === viewId && typeof event.repoId === "string") onRepoChanged(event);
            }
          }
        } catch {
        }
        if (!controller.signal.aborted) {
          retry = setTimeout(listen, retryMs);
          retryMs = Math.min(3e4, retryMs * 2);
        }
      };
      void listen();
      return () => {
        controller.abort();
        clearTimeout(retry);
      };
    }
  };
}
var gitBridge = createGitBridge();

// src/components/BatchPullDrawer.tsx
var import_react3 = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var CONCURRENCY_OPTIONS = [4, 6, 8, 12];
var BatchPullDrawer = ({
  isOpen,
  repos,
  selectedRepoIds,
  tasks,
  isRunning,
  strategy,
  concurrency,
  onChangeStrategy,
  onChangeConcurrency,
  onStartBatchPull,
  onClose,
  onOpenRepoConflict
}) => {
  const [expandedTaskId, setExpandedTaskId] = (0, import_react3.useState)(null);
  if (!isOpen) return null;
  const targetRepos = repos.filter((r) => selectedRepoIds.includes(r.id));
  const runningCount = tasks.filter((t) => t.status === "running").length;
  const completedCount = tasks.filter(
    (t) => t.status !== "queued" && t.status !== "running"
  ).length;
  const conflictCount = tasks.filter((t) => t.status === "conflict").length;
  const errorCount = tasks.filter((t) => t.status === "error").length;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-y-0 right-0 z-40 w-[460px] max-w-full bg-[#2B2D30] border-l border-[#393B40] shadow-2xl flex flex-col", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-4 py-3 border-b border-[#393B40] flex items-center justify-between bg-[#26282E]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 text-[#3574F0]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-sm font-semibold text-[#DFE1E5]", children: [
          "\u6279\u91CF\u62C9\u53D6\u8C03\u5EA6\u53F0 (",
          targetRepos.length,
          " \u4E2A\u4ED3\u5E93)"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 border-b border-[#393B40] space-y-3 bg-[#1E1F22]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-[#9DA0A8]", children: "\u62C9\u53D6\u7B56\u7565 (git pull)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap items-center gap-1 p-0.5 rounded bg-[#2B2D30] border border-[#393B40]", children: [
            { id: "merge", label: "Merge" },
            { id: "rebase", label: "Rebase (--rebase)" },
            { id: "ff-only", label: "FF Only" }
          ].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              disabled: isRunning,
              onClick: () => onChangeStrategy(opt.id),
              className: `px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${strategy === opt.id ? "bg-[#3574F0] text-white" : "text-[#9DA0A8] hover:text-white"}`,
              children: opt.label
            },
            opt.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[11px] text-[#6F737A]", children: "\u6709\u672C\u5730\u672A\u63D0\u4EA4\u53D8\u66F4\u4E14\u65E0\u51B2\u7A81\u65F6\u5C06\u81EA\u52A8\u6682\u5B58\u5E76\u6062\u590D\uFF08\u4FDD\u7559 git add \u6682\u5B58\u72B6\u6001\uFF09\uFF0C\u4E0D\u4F1A\u4E2D\u65AD\u6279\u91CF\u62C9\u53D6" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-[#9DA0A8]", children: "\u5E76\u53D1\u5EA6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap items-center gap-1 p-0.5 rounded bg-[#2B2D30] border border-[#393B40]", children: CONCURRENCY_OPTIONS.map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            disabled: isRunning,
            onClick: () => onChangeConcurrency(num),
            className: `px-2.5 py-1 rounded text-[11px] font-mono tabular-nums font-medium transition-colors whitespace-nowrap cursor-pointer ${concurrency === num ? "bg-[#3574F0] text-white" : "text-[#9DA0A8] hover:text-white"}`,
            children: [
              num,
              " \u5E76\u53D1"
            ]
          },
          num
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-[#868A91] tabular-nums", children: tasks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          runningCount > 0 ? `\u5E76\u53D1\u4E2D ${runningCount} \xB7 ` : "",
          "\u5DF2\u5B8C\u6210 ",
          completedCount,
          "/",
          tasks.length,
          conflictCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-[#F75464] ml-2", children: [
            "\xB7 ",
            conflictCount,
            " \u51B2\u7A81"
          ] }),
          errorCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-[#F75464] ml-2", children: [
            "\xB7 ",
            errorCount,
            " \u5931\u8D25"
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "\u5C06\u4EE5\u6700\u591A ",
          Math.min(concurrency, Math.max(1, targetRepos.length)),
          " \u8DEF\u5E76\u53D1\u6267\u884C git pull"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            disabled: isRunning || targetRepos.length === 0,
            onClick: onStartBatchPull,
            className: "h-8 px-3.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs font-medium text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
            children: isRunning ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5E76\u53D1\u6267\u884C\u4E2D..." })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5F00\u59CB\u5E76\u53D1\u62C9\u53D6" })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 overflow-y-auto divide-y divide-[#323438]", children: tasks.length === 0 ? targetRepos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-4 py-3 flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium text-[#DFE1E5] truncate", children: repo.name }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-[11px] font-mono text-[#6F737A] truncate mt-0.5", children: [
          repo.currentBranch,
          " \xB7 ",
          repo.behind > 0 ? `\u843D\u540E \u2193${repo.behind}` : "\u5F85\u68C0\u67E5\u8FDC\u7A0B"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[11px] text-[#868A91] shrink-0", children: "\u5F85\u6267\u884C" })
    ] }, repo.id)) : tasks.map((task) => {
      const isExpanded = expandedTaskId === task.repoId;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#2B2D30]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#2F3136] cursor-pointer",
            onClick: () => setExpandedTaskId(isExpanded ? null : task.repoId),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
                isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-medium text-[#DFE1E5] truncate", children: task.repoName }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[11px] font-mono text-[#548AF7] truncate", children: task.branch })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[11px] text-[#868A91] mt-0.5 truncate", children: task.summary })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
                task.status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 text-[#3574F0] animate-spin" }),
                (task.status === "updated" || task.status === "up-to-date") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#57965C]" }),
                task.status === "conflict" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      onOpenRepoConflict(task.repoId);
                    },
                    className: "px-2 py-1 rounded bg-[#F75464]/15 border border-[#F75464]/40 text-[#F75464] hover:bg-[#F75464]/25 text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3" }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5904\u7406\u51B2\u7A81" })
                    ]
                  }
                ),
                task.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4 text-[#F75464]" }),
                task.status === "queued" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[11px] text-[#6F737A]", children: "\u6392\u961F\u4E2D" })
              ] })
            ]
          }
        ),
        task.status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-0.5 bg-[#1E1F22] w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "h-full bg-[#3574F0] transition-all duration-200",
            style: { width: `${task.progress}%` }
          }
        ) }),
        isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "px-4 py-2.5 bg-[#1E1F22] border-t border-[#323438] text-[11px] font-mono text-[#9DA0A8] whitespace-pre-wrap overflow-x-auto", children: task.cliOutput })
      ] }, task.repoId);
    }) })
  ] });
};

// src/components/ContextMenu.tsx
var import_react4 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var WorkbenchContextMenuContext = (0, import_react4.createContext)(null);
function useWorkbenchContextMenu() {
  const ctx = (0, import_react4.useContext)(WorkbenchContextMenuContext);
  if (ctx) return ctx;
  return {
    openContextMenu: () => {
    },
    openContextMenuAt: () => {
    },
    closeContextMenu: () => {
    }
  };
}
var ContextMenuProvider = ({
  children
}) => {
  const [menu, setMenu] = (0, import_react4.useState)(null);
  const [coords, setCoords] = (0, import_react4.useState)({ left: 0, top: 0 });
  const [activeIndex, setActiveIndex] = (0, import_react4.useState)(-1);
  const menuRef = (0, import_react4.useRef)(null);
  const closeContextMenu = (0, import_react4.useCallback)(() => {
    setMenu(null);
    setActiveIndex(-1);
  }, []);
  const openContextMenuAt = (0, import_react4.useCallback)(
    (x, y, items, title) => {
      if (items.length === 0) return;
      setMenu({ x, y, items, title });
      setCoords({ left: x, top: y });
      setActiveIndex(-1);
    },
    []
  );
  const openContextMenu = (0, import_react4.useCallback)(
    (event, items, title) => {
      if (items.length === 0) return;
      event.preventDefault();
      event.stopPropagation();
      openContextMenuAt(event.clientX, event.clientY, items, title);
    },
    [openContextMenuAt]
  );
  (0, import_react4.useLayoutEffect)(() => {
    if (!menu || !menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    const pad = 8;
    const maxLeft = Math.max(pad, window.innerWidth - rect.width - pad);
    const maxTop = Math.max(pad, window.innerHeight - rect.height - pad);
    setCoords({
      left: Math.min(Math.max(pad, menu.x), maxLeft),
      top: Math.min(Math.max(pad, menu.y), maxTop)
    });
  }, [menu]);
  (0, import_react4.useEffect)(() => {
    if (!menu) return;
    const handlePointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeContextMenu();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeContextMenu();
        return;
      }
      const enabledIndices = menu.items.map((item, idx) => item.disabled ? -1 : idx).filter((idx) => idx !== -1);
      if (enabledIndices.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => {
          const curPos = enabledIndices.indexOf(prev);
          return enabledIndices[(curPos + 1) % enabledIndices.length];
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => {
          const curPos = enabledIndices.indexOf(prev);
          if (curPos <= 0) return enabledIndices[enabledIndices.length - 1];
          return enabledIndices[curPos - 1];
        });
      } else if (e.key === "Enter" && activeIndex >= 0) {
        const chosen = menu.items[activeIndex];
        if (chosen && !chosen.disabled) {
          e.preventDefault();
          closeContextMenu();
          chosen.onSelect();
        }
      }
    };
    const handleDismiss = () => closeContextMenu();
    document.addEventListener("mousedown", handlePointerDown, true);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("resize", handleDismiss);
    window.addEventListener("blur", handleDismiss);
    window.addEventListener("scroll", handleDismiss, true);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("resize", handleDismiss);
      window.removeEventListener("blur", handleDismiss);
      window.removeEventListener("scroll", handleDismiss, true);
    };
  }, [menu, activeIndex, closeContextMenu]);
  const menuNode = menu ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      ref: menuRef,
      role: "menu",
      style: {
        position: "fixed",
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        zIndex: 99999
      },
      onContextMenu: (e) => e.preventDefault(),
      className: "dsh-git-workbench-root min-w-[200px] max-w-[280px] rounded-md bg-[#2B2D30] border border-[#45484F] shadow-2xl py-1 text-xs text-[#DFE1E5] select-none",
      children: [
        menu.title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "px-3 py-1.5 text-[10px] font-mono text-[#868A91] border-b border-[#393B40] truncate", children: menu.title }),
        menu.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react4.Fragment, { children: [
          item.dividerBefore && idx > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "my-1 border-t border-[#393B40]", role: "separator" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: item.disabled,
              onMouseEnter: () => {
                if (!item.disabled) setActiveIndex(idx);
              },
              onClick: (e) => {
                e.stopPropagation();
                if (item.disabled) return;
                closeContextMenu();
                item.onSelect();
              },
              className: `w-full px-3 py-1.5 flex items-center justify-between gap-2.5 text-left transition-colors ${item.disabled ? "opacity-40 cursor-not-allowed text-[#6F737A]" : activeIndex === idx ? item.danger ? "bg-[#F75464]/20 text-[#FF8A95] cursor-pointer" : "bg-[#2E436E] text-white cursor-pointer" : item.danger ? "text-[#F75464] hover:bg-[#F75464]/20 cursor-pointer" : "text-[#DFE1E5] hover:bg-[#2E436E] hover:text-white cursor-pointer"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "w-3.5 h-3.5 flex items-center justify-center shrink-0", children: item.icon }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "truncate", children: item.label })
                ] }),
                item.hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[10px] font-mono text-[#868A91] shrink-0", children: item.hint })
              ]
            }
          )
        ] }, item.id))
      ]
    }
  ) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    WorkbenchContextMenuContext.Provider,
    {
      value: { openContextMenu, openContextMenuAt, closeContextMenu },
      children: [
        children,
        menuNode
      ]
    }
  );
};

// src/components/MultiRepoBoard.tsx
var import_react5 = require("react");

// src/utils/dshFileUri.ts
function isWindowsDrivePath(p) {
  return /^[A-Za-z]:[\\/]/.test(p);
}
function isUncPath(p) {
  return /^(\\\\|\/\/)[^\\/]+[\\/][^\\/]+/.test(p);
}
function normalizePosixSlashes(p) {
  return p.replace(/\\/g, "/").replace(/\/+$/, "");
}
function joinRepoPath(repoPath, relPath) {
  const cleanRel = relPath.replace(/^[\\/]+/, "").replace(/\\/g, "/");
  if (!repoPath) return cleanRel;
  if (!cleanRel) return repoPath;
  const useBackslash = repoPath.includes("\\") && !repoPath.includes("/");
  const base = repoPath.replace(/[\\/]+$/, "");
  if (useBackslash) {
    return `${base}\\${cleanRel.replace(/\//g, "\\")}`;
  }
  return `${base}/${cleanRel}`;
}
function encodeSegment(segment) {
  return encodeURIComponent(segment).replace(/%3A/gi, ":");
}
function encodeFileSegments(posixPath) {
  return posixPath.split("/").map(encodeSegment).join("/");
}
function relativeToRoot(root, file) {
  const prefix = normalizePosixSlashes(root) + "/";
  const windows = isWindowsDrivePath(prefix) || isUncPath(prefix);
  const inside = windows ? file.toLowerCase().startsWith(prefix.toLowerCase()) : file.startsWith(prefix);
  return inside ? file.slice(prefix.length) : null;
}
function buildDshFileResourceAddresses(opts) {
  const sid = opts.sessionId?.trim();
  if (!sid || !opts.absPath.trim()) return [];
  const file = normalizePosixSlashes(opts.absPath);
  const relative = opts.sessionCwd ? relativeToRoot(opts.sessionCwd, file) : null;
  const prefix = `dsh-resource://file/session/${encodeSegment(sid)}/`;
  return (relative ? [relative, file] : [file]).map((path) => prefix + encodeFileSegments(path));
}
function workbenchFileCandidates(repos, filePath, sessionCwd) {
  const file = normalizePosixSlashes(filePath).replace(/^(?:\.\/)+/, "");
  if (!file || file.split("/").includes("..")) return [];
  const absolute = file.startsWith("/") || isWindowsDrivePath(file);
  const target = absolute ? file : sessionCwd ? normalizePosixSlashes(joinRepoPath(sessionCwd, file)) : null;
  if (target) {
    const owners = [];
    let longest = -1;
    for (const repo of repos) {
      const relative = relativeToRoot(repo.path, target);
      if (!relative) continue;
      const length = target.length - relative.length;
      if (length < longest) continue;
      if (length > longest) owners.length = 0;
      longest = length;
      owners.push({ repoId: repo.id, relPath: relative });
    }
    if (owners.length || absolute) return owners;
  }
  const candidates = [];
  for (const repo of repos) {
    const windows = isWindowsDrivePath(repo.path) || isUncPath(repo.path);
    const change = repo.changes.find(({ path }) => {
      const rel = normalizePosixSlashes(path);
      return windows ? rel.toLowerCase() === file.toLowerCase() : rel === file;
    });
    if (change) candidates.push({ repoId: repo.id, relPath: change.path });
  }
  return candidates;
}
async function copyTextToClipboard(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

// src/state/workbenchMemoryStore.ts
var MAX_APP_ENTRIES = 20;
var MAX_UI_ENTRIES = 40;
var appMemory = /* @__PURE__ */ new Map();
var repoUiMemory = /* @__PURE__ */ new Map();
var gitLogUiMemory = /* @__PURE__ */ new Map();
var boardUiMemory = /* @__PURE__ */ new Map();
var layoutWidthMemory = /* @__PURE__ */ new Map();
var pendingFocusFiles = /* @__PURE__ */ new Map();
function setBounded(map, key, value, limit) {
  if (map.has(key)) {
    map.delete(key);
  }
  map.set(key, value);
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    if (oldest === void 0) break;
    map.delete(oldest);
  }
}
function getAppMemory(scopeKey) {
  return appMemory.get(scopeKey);
}
function setAppMemory(scopeKey, snapshot) {
  setBounded(appMemory, scopeKey, snapshot, MAX_APP_ENTRIES);
}
function getRepoWorkbenchUiState(key) {
  return repoUiMemory.get(key);
}
function setRepoWorkbenchUiState(key, state) {
  setBounded(repoUiMemory, key, state, MAX_UI_ENTRIES);
}
function getGitLogUiState(key) {
  return gitLogUiMemory.get(key);
}
function setGitLogUiState(key, state) {
  setBounded(gitLogUiMemory, key, state, MAX_UI_ENTRIES);
}
function getMultiRepoBoardUiState(key) {
  return boardUiMemory.get(key);
}
function setMultiRepoBoardUiState(key, state) {
  setBounded(boardUiMemory, key, state, MAX_UI_ENTRIES);
}
function getCachedLayoutWidth(key) {
  return layoutWidthMemory.get(key) ?? 0;
}
function setCachedLayoutWidth(key, width) {
  if (width > 0) {
    setBounded(layoutWidthMemory, key, width, MAX_UI_ENTRIES);
  }
}
function setPendingFocusFile(filePath, sessionId) {
  const trimmed = filePath.trim();
  if (!trimmed) return;
  setBounded(pendingFocusFiles, sessionId ?? "", { path: trimmed, at: Date.now() }, MAX_APP_ENTRIES);
}
function consumePendingFocusFile(sessionId, maxAgeMs = 15e3) {
  const key = sessionId ?? "";
  const current = pendingFocusFiles.get(key);
  if (!current) return null;
  pendingFocusFiles.delete(key);
  if (Date.now() - current.at > maxAgeMs) return null;
  return current.path;
}

// src/components/MultiRepoBoard.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var MultiRepoBoard = ({
  workspace,
  selectedRepoIds,
  busyAction = null,
  onToggleSelectRepo,
  onToggleSelectAll,
  onOpenRepoDetail,
  onQuickFetchRepo,
  onQuickPullRepo,
  onOpenPushModal,
  onOpenBatchPull,
  onBatchCheckout,
  onCheckoutSingleBranch,
  onNotify,
  persistKey
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `board::${workspace.id}`;
  const layoutKey = "board::layoutWidth";
  const savedUi = (0, import_react5.useMemo)(() => getMultiRepoBoardUiState(effectivePersistKey), []);
  const [subView, setSubView] = (0, import_react5.useState)(() => savedUi?.subView ?? "repos");
  const [searchQuery, setSearchQuery] = (0, import_react5.useState)(() => savedUi?.searchQuery ?? "");
  const [statusFilter, setStatusFilter] = (0, import_react5.useState)(
    () => savedUi?.statusFilter ?? "all"
  );
  const [batchBranchName, setBatchBranchName] = (0, import_react5.useState)(() => savedUi?.batchBranchName ?? "");
  const [createIfMissing, setCreateIfMissing] = (0, import_react5.useState)(() => savedUi?.createIfMissing ?? true);
  const containerRef = (0, import_react5.useRef)(null);
  const [containerWidth, setContainerWidth] = (0, import_react5.useState)(
    () => getCachedLayoutWidth(layoutKey) || 1024
  );
  const selectAllRef = (0, import_react5.useRef)(null);
  (0, import_react5.useEffect)(() => {
    setMultiRepoBoardUiState(effectivePersistKey, {
      subView,
      searchQuery,
      statusFilter,
      batchBranchName,
      createIfMissing
    });
  }, [
    effectivePersistKey,
    subView,
    searchQuery,
    statusFilter,
    batchBranchName,
    createIfMissing
  ]);
  (0, import_react5.useLayoutEffect)(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
        setCachedLayoutWidth(layoutKey, el.clientWidth);
      }
    };
    updateWidth();
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setContainerWidth(entry.contentRect.width);
          setCachedLayoutWidth(layoutKey, entry.contentRect.width);
        }
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const isCompact = containerWidth > 0 && containerWidth < 780;
  const stats = (0, import_react5.useMemo)(() => {
    const repos = workspace.repos;
    return {
      total: repos.length,
      behind: repos.filter((r) => r.behind > 0).length,
      ahead: repos.filter((r) => r.ahead > 0).length,
      dirty: repos.filter((r) => r.changes.length > 0).length,
      conflict: repos.filter((r) => r.health === "CONFLICT" || r.changes.some((c) => c.type === "U")).length
    };
  }, [workspace.repos]);
  const filteredRepos = (0, import_react5.useMemo)(() => {
    return workspace.repos.filter((repo) => {
      const matchesQuery = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || repo.currentBranch.toLowerCase().includes(searchQuery.toLowerCase()) || repo.path.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesQuery) return false;
      if (statusFilter === "behind") return repo.behind > 0;
      if (statusFilter === "ahead") return repo.ahead > 0;
      if (statusFilter === "dirty") return repo.changes.length > 0;
      if (statusFilter === "conflict") {
        return repo.health === "CONFLICT" || repo.changes.some((c) => c.type === "U");
      }
      return true;
    });
  }, [workspace.repos, searchQuery, statusFilter]);
  const selectedFilteredCount = (0, import_react5.useMemo)(
    () => filteredRepos.filter((r) => selectedRepoIds.includes(r.id)).length,
    [filteredRepos, selectedRepoIds]
  );
  const allFilteredSelected = filteredRepos.length > 0 && selectedFilteredCount === filteredRepos.length;
  (0, import_react5.useEffect)(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = selectedFilteredCount > 0 && selectedFilteredCount < filteredRepos.length;
    }
  }, [selectedFilteredCount, filteredRepos.length]);
  const matrixBranches = (0, import_react5.useMemo)(() => {
    const set = /* @__PURE__ */ new Set();
    workspace.repos.forEach((r) => {
      r.branches.filter((b) => b.kind === "local").forEach((b) => set.add(b.name));
    });
    return Array.from(set);
  }, [workspace.repos]);
  const targetIdsForBatch = workspace.repos.filter((r) => selectedRepoIds.includes(r.id)).map((r) => r.id);
  const handleRepoContextMenu = (e, repo) => {
    const isSelected = selectedRepoIds.includes(repo.id);
    openContextMenu(
      e,
      [
        {
          id: "open-repo",
          label: "\u6253\u5F00 Git \u5DE5\u4F5C\u53F0",
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
          onSelect: () => onOpenRepoDetail(repo.id)
        },
        {
          id: "repo-fetch",
          label: "Fetch (git fetch --all --prune)",
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(RefreshCw, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
          dividerBefore: true,
          onSelect: () => onQuickFetchRepo(repo.id)
        },
        {
          id: "repo-pull",
          label: "Pull \u62C9\u53D6\u6700\u65B0\u63D0\u4EA4",
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Download, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
          onSelect: () => onQuickPullRepo(repo.id)
        },
        {
          id: "repo-push",
          label: "Push \u63A8\u9001\u5F53\u524D\u5206\u652F...",
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Upload, { className: "w-3.5 h-3.5 text-[#57965C]" }),
          onSelect: () => onOpenPushModal(repo.id)
        },
        {
          id: "repo-select",
          label: isSelected ? "\u53D6\u6D88\u6279\u91CF\u52FE\u9009" : "\u52FE\u9009\u53C2\u4E0E\u6279\u91CF\u64CD\u4F5C",
          icon: isSelected ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Square, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SquareCheckBig, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
          dividerBefore: true,
          onSelect: () => onToggleSelectRepo(repo.id)
        },
        {
          id: "copy-repo-path",
          label: "\u590D\u5236\u4ED3\u5E93\u672C\u5730\u8DEF\u5F84",
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
          dividerBefore: true,
          onSelect: () => {
            void copyTextToClipboard(repo.path).then((ok) => {
              if (ok) onNotify?.(`\u5DF2\u590D\u5236\u4ED3\u5E93\u8DEF\u5F84\uFF1A${repo.path}`);
            });
          }
        },
        {
          id: "copy-repo-branch",
          label: `\u590D\u5236\u5F53\u524D\u5206\u652F\u540D (${repo.currentBranch})`,
          icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GitBranch, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
          onSelect: () => {
            void copyTextToClipboard(repo.currentBranch).then((ok) => {
              if (ok) onNotify?.(`\u5DF2\u590D\u5236\u5206\u652F\u540D\uFF1A${repo.currentBranch}`);
            });
          }
        }
      ],
      repo.name
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: containerRef, className: "flex-1 flex flex-col min-h-0 min-w-0 bg-[#1E1F22]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "px-3 sm:px-5 py-2 border-b border-[#393B40] bg-[#26282E] space-y-2 shrink-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-0.5 p-0.5 rounded bg-[#1E1F22] shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => setSubView("repos"),
                className: `h-7 px-2.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${subView === "repos" ? "bg-[#3574F0] text-white" : "text-[#9DA0A8] hover:text-white"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FolderGit2, { className: "w-3.5 h-3.5 shrink-0" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u4ED3\u5E93\u770B\u677F" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => setSubView("branch-matrix"),
                className: `h-7 px-2.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${subView === "branch-matrix" ? "bg-[#3574F0] text-white" : "text-[#9DA0A8] hover:text-white"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GitFork, { className: "w-3.5 h-3.5 shrink-0" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u5206\u652F\u77E9\u9635" })
                ]
              }
            )
          ] }),
          subView === "repos" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative flex-1 min-w-[140px] max-w-[280px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Search, { className: "w-3.5 h-3.5 text-[#868A91] absolute left-2.5 top-1/2 -translate-y-1/2" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                placeholder: "\u7B5B\u9009\u4ED3\u5E93\u3001\u5206\u652F\u6216\u8DEF\u5F84...",
                className: "h-7 pl-8 pr-2.5 w-full rounded bg-[#1E1F22] border border-[#393B40]/80 text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
          !isCompact && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "span",
            {
              className: "text-[11px] font-mono text-[#6F737A] truncate max-w-[260px]",
              title: workspace.rootPath,
              children: workspace.rootPath
            }
          ),
          selectedRepoIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              onClick: onOpenBatchPull,
              className: "h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Download, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "\u6279\u91CF\u62C9\u53D6\u6240\u9009 (",
                  selectedRepoIds.length,
                  ")"
                ] })
              ]
            }
          )
        ] })
      ] }),
      subView === "repos" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between gap-2 overflow-x-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex items-center gap-1 shrink-0", children: [
          { id: "all", label: "\u5168\u90E8", count: stats.total, accent: "text-[#DFE1E5]" },
          { id: "behind", label: "\u5F85\u62C9\u53D6", count: stats.behind, accent: "text-[#E0A545]" },
          { id: "ahead", label: "\u5F85\u63A8\u9001", count: stats.ahead, accent: "text-[#548AF7]" },
          { id: "dirty", label: "\u672A\u63D0\u4EA4", count: stats.dirty, accent: "text-[#DFE1E5]" },
          {
            id: "conflict",
            label: "\u51B2\u7A81",
            count: stats.conflict,
            accent: stats.conflict > 0 ? "text-[#F75464]" : "text-[#57965C]"
          }
        ].map((tab) => {
          const active = statusFilter === tab.id;
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => setStatusFilter(tab.id),
              className: `h-6 px-2 rounded text-[11px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${active ? "bg-[#2E436E] text-white" : "text-[#9DA0A8] hover:text-white hover:bg-[#323438]"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tab.label }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "span",
                  {
                    className: `font-mono tabular-nums ${active ? "text-white" : tab.count > 0 ? tab.accent : "text-[#6F737A]"}`,
                    children: tab.count
                  }
                )
              ]
            },
            tab.id
          );
        }) }),
        isCompact && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "flex items-center gap-1.5 text-[11px] text-[#9DA0A8] cursor-pointer select-none shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "input",
            {
              ref: selectAllRef,
              type: "checkbox",
              checked: allFilteredSelected,
              onChange: () => onToggleSelectAll(
                allFilteredSelected ? [] : filteredRepos.map((r) => r.id)
              ),
              className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tabular-nums", children: [
            "\u5168\u9009 (",
            selectedFilteredCount,
            "/",
            filteredRepos.length,
            ")"
          ] })
        ] })
      ] })
    ] }),
    subView === "repos" ? isCompact ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex-1 overflow-y-auto min-h-0", children: filteredRepos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "py-12 text-center text-xs text-[#868A91]", children: "\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u65E0\u5339\u914D\u4ED3\u5E93" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: filteredRepos.map((repo) => {
      const isSelected = selectedRepoIds.includes(repo.id);
      const latestCommit = repo.commits[0];
      const conflictCount = repo.changes.filter((c) => c.type === "U").length;
      const modifiedCount = repo.changes.filter((c) => c.type === "M").length;
      const untrackedCount = repo.changes.filter((c) => c.type === "?").length;
      const addedCount = repo.changes.filter((c) => c.type === "A").length;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          onClick: () => onOpenRepoDetail(repo.id),
          onContextMenu: (e) => handleRepoContextMenu(e, repo),
          className: `p-3 border-b border-[#323438] transition-colors cursor-pointer space-y-2 ${isSelected ? "bg-[#2E436E]/30" : "hover:bg-[#26282E]"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-start gap-2.5 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: isSelected,
                    onClick: (e) => e.stopPropagation(),
                    onChange: () => onToggleSelectRepo(repo.id),
                    className: "mt-0.5 rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-xs font-semibold text-[#DFE1E5] truncate", children: repo.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[10px] font-mono text-[#6F737A]", children: repo.eolMode })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-mono text-[#6F737A] truncate", children: repo.path })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "div",
                {
                  className: "inline-flex items-center gap-1 font-mono text-xs text-[#548AF7] shrink-0",
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GitBranch, { className: "w-3 h-3 shrink-0" }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "select",
                      {
                        value: repo.currentBranch,
                        onChange: (e) => onCheckoutSingleBranch(repo.id, e.target.value),
                        className: "bg-[#1E1F22] border border-[#393B40] rounded px-1.5 py-0.5 text-[11px] focus:outline-none cursor-pointer text-[#548AF7] max-w-[130px]",
                        children: repo.branches.filter((b) => b.kind === "local").map((b) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                          "option",
                          {
                            value: b.name,
                            className: "bg-[#2B2D30] text-[#DFE1E5]",
                            children: b.name
                          },
                          b.name
                        ))
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 pl-6 text-[11px] font-mono tabular-nums", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: conflictCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1 text-[#F75464] font-medium", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TriangleAlert, { className: "w-3 h-3 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "\u5B58\u5728 ",
                  conflictCount,
                  " \u5904\u51B2\u7A81"
                ] })
              ] }) : repo.ahead === 0 && repo.behind === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1 text-[#57965C]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CircleCheck, { className: "w-3 h-3 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "\u5DF2\u540C\u6B65 \xB7 ",
                  repo.lastSyncAt
                ] })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2", children: [
                repo.ahead > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-0.5 text-[#548AF7]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ArrowUp, { className: "w-3 h-3" }),
                  repo.ahead
                ] }),
                repo.behind > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-0.5 text-[#E0A545]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ArrowDown, { className: "w-3 h-3" }),
                  repo.behind
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "font-sans text-[#6F737A]", children: [
                  "\xB7 ",
                  repo.lastSyncAt
                ] })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: repo.changes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[#6F737A]", children: "\u5DE5\u4F5C\u6811\u5E72\u51C0" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                modifiedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#548AF7]", children: [
                  modifiedCount,
                  "M"
                ] }),
                addedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#57965C]", children: [
                  addedCount,
                  "A"
                ] }),
                untrackedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#D16969]", children: [
                  untrackedCount,
                  "?"
                ] }),
                conflictCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#F75464]", children: [
                  conflictCount,
                  "U"
                ] })
              ] }) })
            ] }),
            latestCommit && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pl-6 text-[11px] text-[#9DA0A8] truncate", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-mono text-[#868A91] mr-1.5", children: latestCommit.shortHash }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[#DFE1E5]", children: latestCommit.subject }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#6F737A] ml-1.5", children: [
                "\xB7 ",
                latestCommit.author
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "div",
              {
                className: "pl-6 flex items-center justify-between gap-1.5",
                onClick: (e) => e.stopPropagation(),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        disabled: busyAction?.repoId === repo.id,
                        onClick: () => onQuickFetchRepo(repo.id),
                        title: "git fetch --all --prune",
                        className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50",
                        children: [
                          busyAction?.repoId === repo.id && busyAction.kind === "fetch" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(RefreshCw, { className: "w-3 h-3" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Fetch" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        disabled: busyAction?.repoId === repo.id,
                        onClick: () => onQuickPullRepo(repo.id),
                        title: "\u667A\u80FD\u62C9\u53D6\u6700\u65B0\u63D0\u4EA4",
                        className: `h-6 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 ${repo.behind > 0 ? "bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25 font-medium" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                        children: [
                          busyAction?.repoId === repo.id && busyAction.kind === "pull" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Download, { className: "w-3 h-3 text-[#548AF7]" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Pull" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => onOpenPushModal(repo.id),
                        title: "\u63A8\u9001\u5F53\u524D\u5206\u652F\u5230 Remote (\u652F\u6301\u65B0\u5EFA\u8FDC\u7A0B\u5206\u652F)",
                        className: `h-6 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer ${repo.ahead > 0 ? "bg-[#3574F0]/15 text-[#548AF7] hover:bg-[#3574F0]/25 font-medium" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Upload, { className: "w-3 h-3 text-[#57965C]" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Push" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => onOpenRepoDetail(repo.id),
                      className: "h-6 px-2 rounded hover:bg-[#3574F0] text-[11px] font-medium text-[#548AF7] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u8FDB\u5165" }),
                        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExternalLink, { className: "w-3 h-3" })
                      ]
                    }
                  )
                ]
              }
            )
          ]
        },
        repo.id
      );
    }) }) }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex-1 overflow-auto min-h-0", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "w-full border-collapse text-left", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { className: "sticky top-0 z-10 bg-[#26282E] border-b border-[#393B40] text-[11px] font-medium text-[#868A91]", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 pl-6 pr-2 w-10", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "input",
          {
            ref: selectAllRef,
            type: "checkbox",
            checked: allFilteredSelected,
            onChange: () => onToggleSelectAll(
              allFilteredSelected ? [] : filteredRepos.map((r) => r.id)
            ),
            className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3", children: "\u4ED3\u5E93\u540D\u79F0\u4E0E\u672C\u5730\u8DEF\u5F84" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3", children: "\u5F53\u524D\u5206\u652F" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3", children: "\u8FDC\u7A0B\u540C\u6B65\u72B6\u6001" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3", children: "\u5DE5\u4F5C\u533A\u53D8\u66F4" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3", children: "\u6700\u8FD1\u63D0\u4EA4" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 pl-3 pr-6 text-right", children: "\u64CD\u4F5C" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tbody", { className: "divide-y divide-[#2B2D30] text-xs", children: filteredRepos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { colSpan: 7, className: "py-12 text-center text-[#868A91]", children: "\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u65E0\u5339\u914D\u4ED3\u5E93" }) }) : filteredRepos.map((repo) => {
        const isSelected = selectedRepoIds.includes(repo.id);
        const latestCommit = repo.commits[0];
        const conflictCount = repo.changes.filter((c) => c.type === "U").length;
        const modifiedCount = repo.changes.filter((c) => c.type === "M").length;
        const untrackedCount = repo.changes.filter((c) => c.type === "?").length;
        const addedCount = repo.changes.filter((c) => c.type === "A").length;
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "tr",
          {
            onClick: () => onOpenRepoDetail(repo.id),
            onContextMenu: (e) => handleRepoContextMenu(e, repo),
            className: `group transition-colors cursor-pointer ${isSelected ? "bg-[#2E436E]/35 hover:bg-[#2E436E]/50" : "hover:bg-[#26282E]"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "td",
                {
                  className: "py-2.5 pl-6 pr-2",
                  onClick: (e) => e.stopPropagation(),
                  children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                    "input",
                    {
                      type: "checkbox",
                      checked: isSelected,
                      onChange: () => onToggleSelectRepo(repo.id),
                      className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                    }
                  )
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("td", { className: "py-2.5 px-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-semibold text-[#DFE1E5] group-hover:text-white", children: repo.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[11px] font-mono text-[#6F737A]", children: repo.eolMode })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-mono text-[#6F737A] truncate max-w-[300px]", children: repo.path })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3", onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "inline-flex items-center gap-1.5 font-mono text-[#548AF7]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GitBranch, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "select",
                  {
                    value: repo.currentBranch,
                    onChange: (e) => onCheckoutSingleBranch(repo.id, e.target.value),
                    className: "bg-transparent hover:bg-[#2B2D30] rounded px-1 py-0.5 focus:outline-none cursor-pointer text-[#548AF7]",
                    children: repo.branches.filter((b) => b.kind === "local").map((b) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "option",
                      {
                        value: b.name,
                        className: "bg-[#2B2D30] text-[#DFE1E5]",
                        children: b.name
                      },
                      b.name
                    ))
                  }
                )
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3 font-mono tabular-nums", children: conflictCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1.5 text-[#F75464] font-medium", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "\u5B58\u5728 ",
                  conflictCount,
                  " \u5904\u51B2\u7A81"
                ] })
              ] }) : repo.ahead === 0 && repo.behind === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1.5 text-[#57965C]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "\u5DF2\u540C\u6B65 \xB7 ",
                  repo.lastSyncAt
                ] })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2.5", children: [
                repo.ahead > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-0.5 text-[#548AF7]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ArrowUp, { className: "w-3 h-3" }),
                  repo.ahead
                ] }),
                repo.behind > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-0.5 text-[#E0A545]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ArrowDown, { className: "w-3 h-3" }),
                  repo.behind
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[11px] font-sans text-[#6F737A]", children: [
                  "\xB7 ",
                  repo.lastSyncAt
                ] })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3 font-mono tabular-nums", children: repo.changes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[#6F737A]", children: "\u5DE5\u4F5C\u6811\u5E72\u51C0" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2 text-[11px]", children: [
                modifiedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#548AF7]", children: [
                  modifiedCount,
                  "M"
                ] }),
                addedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#57965C]", children: [
                  addedCount,
                  "A"
                ] }),
                untrackedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#D16969]", children: [
                  untrackedCount,
                  "?"
                ] }),
                conflictCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "text-[#F75464]", children: [
                  conflictCount,
                  "U"
                ] })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("td", { className: "py-2.5 px-3 max-w-[260px]", children: [
                latestCommit ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "truncate", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-mono text-[#868A91] mr-1.5", children: latestCommit.shortHash }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[#DFE1E5]", children: latestCommit.subject })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[#6F737A]", children: "\u2014" }),
                latestCommit && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "text-[11px] text-[#6F737A] mt-0.5", children: [
                  latestCommit.author,
                  " \xB7 ",
                  latestCommit.timestamp
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "td",
                {
                  className: "py-2.5 pl-3 pr-6 text-right",
                  onClick: (e) => e.stopPropagation(),
                  children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "inline-flex items-center gap-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        disabled: busyAction?.repoId === repo.id,
                        onClick: () => onQuickFetchRepo(repo.id),
                        title: "git fetch --all --prune",
                        className: "h-7 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50",
                        children: [
                          busyAction?.repoId === repo.id && busyAction.kind === "fetch" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(RefreshCw, { className: "w-3 h-3" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Fetch" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        disabled: busyAction?.repoId === repo.id,
                        onClick: () => onQuickPullRepo(repo.id),
                        title: "\u667A\u80FD\u62C9\u53D6\u6700\u65B0\u63D0\u4EA4",
                        className: `h-7 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 ${repo.behind > 0 ? "bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25 font-medium" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                        children: [
                          busyAction?.repoId === repo.id && busyAction.kind === "pull" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Download, { className: "w-3 h-3 text-[#548AF7]" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Pull" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => onOpenPushModal(repo.id),
                        title: "\u63A8\u9001\u5F53\u524D\u5206\u652F\u5230 Remote (\u652F\u6301\u65B0\u5EFA\u8FDC\u7A0B\u5206\u652F)",
                        className: `h-7 px-2 rounded text-[11px] flex items-center gap-1 whitespace-nowrap cursor-pointer ${repo.ahead > 0 ? "bg-[#3574F0]/15 text-[#548AF7] hover:bg-[#3574F0]/25 font-medium" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Upload, { className: "w-3 h-3 text-[#57965C]" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Push" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => onOpenRepoDetail(repo.id),
                        className: "h-7 px-2.5 rounded bg-[#3574F0]/15 hover:bg-[#3574F0] text-[11px] font-medium text-[#548AF7] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u5DE5\u4F5C\u53F0" }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExternalLink, { className: "w-3 h-3" })
                        ]
                      }
                    )
                  ] })
                }
              )
            ]
          },
          repo.id
        );
      }) })
    ] }) }) : (
      /* Branch Matrix View */
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex-1 flex flex-col min-h-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "px-4 sm:px-6 py-3 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-3 sm:gap-4 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "text-xs text-[#9DA0A8]", children: [
            "\u8DE8\u4ED3\u5E93\u5206\u652F\u5BF9\u9F50\u77E9\u9635 \xB7 \u70B9\u51FB\u5355\u5143\u683C\u53EF\u5FEB\u901F\u68C0\u51FA\u8BE5\u5206\u652F\uFF0C\u6216\u5BF9",
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-white font-medium mx-1", children: targetIdsForBatch.length > 0 ? `\u5DF2\u9009 ${targetIdsForBatch.length} \u4E2A` : "\u52FE\u9009\u7684" }),
            "\u4ED3\u5E93\u6279\u91CF\u5207\u6362/\u521B\u5EFA\u5206\u652F"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                value: batchBranchName,
                onChange: (e) => setBatchBranchName(e.target.value),
                placeholder: "\u8F93\u5165\u76EE\u6807\u5206\u652F\u540D...",
                className: "h-7 px-2.5 w-44 sm:w-48 rounded bg-[#1E1F22] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "flex items-center gap-1.5 text-xs text-[#9DA0A8] whitespace-nowrap cursor-pointer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: createIfMissing,
                  onChange: (e) => setCreateIfMissing(e.target.checked),
                  className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u4E0D\u5B58\u5728\u65F6\u81EA\u52A8\u521B\u5EFA" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (!batchBranchName.trim() || !targetIdsForBatch.length) return;
                  onBatchCheckout(targetIdsForBatch, batchBranchName.trim(), createIfMissing);
                },
                disabled: !targetIdsForBatch.length || !batchBranchName.trim(),
                className: "h-7 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Plus, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "\u6279\u91CF\u68C0\u51FA / \u5EFA\u5206\u652F" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "w-full border-collapse text-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { className: "sticky top-0 z-10 bg-[#26282E] border-b border-[#393B40] text-[11px] font-medium text-[#868A91]", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 pl-6 pr-3 w-10", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "checkbox",
                checked: workspace.repos.length > 0 && workspace.repos.every((r) => selectedRepoIds.includes(r.id)),
                onChange: () => onToggleSelectAll(
                  workspace.repos.every((r) => selectedRepoIds.includes(r.id)) ? [] : workspace.repos.map((r) => r.id)
                ),
                className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3 min-w-[200px]", children: "\u4ED3\u5E93" }),
            matrixBranches.map((branchName) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2.5 px-3 font-mono text-[#DFE1E5]", children: branchName }, branchName))
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tbody", { className: "divide-y divide-[#2B2D30] text-xs", children: workspace.repos.map((repo) => {
            const isSelected = selectedRepoIds.includes(repo.id);
            return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { className: "hover:bg-[#26282E]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 pl-6 pr-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: isSelected,
                  onChange: () => onToggleSelectRepo(repo.id),
                  className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => onOpenRepoDetail(repo.id),
                  className: "font-semibold text-[#DFE1E5] hover:text-[#548AF7] text-left cursor-pointer",
                  children: repo.name
                }
              ) }),
              matrixBranches.map((branchName) => {
                const branch = repo.branches.find(
                  (b) => b.kind === "local" && b.name === branchName
                );
                if (!branch) {
                  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3 text-[#4E5157] font-mono", children: "\u2014" }, branchName);
                }
                const isHead = repo.currentBranch === branch.name;
                return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-2.5 px-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => onCheckoutSingleBranch(repo.id, branch.name),
                    title: isHead ? "\u5F53\u524D\u68C0\u51FA\u5206\u652F (HEAD)" : `\u70B9\u51FB\u68C0\u51FA ${branch.name}`,
                    className: `px-2 py-1 rounded text-[11px] font-mono tabular-nums transition-colors whitespace-nowrap cursor-pointer ${isHead ? "bg-[#2E436E] border border-[#3574F0] text-white font-medium" : "bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8]"}`,
                    children: [
                      isHead ? "HEAD" : "\u5B58\u5728",
                      (branch.ahead ?? 0) > 0 && ` \u2191${branch.ahead}`,
                      (branch.behind ?? 0) > 0 && ` \u2193${branch.behind}`
                    ]
                  }
                ) }, branchName);
              })
            ] }, repo.id);
          }) })
        ] }) })
      ] })
    )
  ] });
};

// src/components/PushBranchModal.tsx
var import_react6 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var PushBranchModal = ({
  isOpen,
  repo,
  onClose,
  onConfirmPush,
  onAddRemote
}) => {
  const [remoteName, setRemoteName] = (0, import_react6.useState)("origin");
  const [targetBranch, setTargetBranch] = (0, import_react6.useState)("");
  const [setUpstream, setSetUpstream] = (0, import_react6.useState)(true);
  const [forceWithLease, setForceWithLease] = (0, import_react6.useState)(false);
  const [newRemoteOpen, setNewRemoteOpen] = (0, import_react6.useState)(false);
  const [newRemoteName, setNewRemoteName] = (0, import_react6.useState)("origin");
  const [newRemoteUrl, setNewRemoteUrl] = (0, import_react6.useState)("");
  const [addingRemote, setAddingRemote] = (0, import_react6.useState)(false);
  const availableRemotes = (0, import_react6.useMemo)(() => {
    if (!repo) return [];
    const map = /* @__PURE__ */ new Map();
    (repo.remotes ?? []).forEach((rm) => map.set(rm.name, rm.url));
    repo.branches.filter((b) => b.kind === "remote" && b.remoteName).forEach((b) => {
      if (!map.has(b.remoteName)) map.set(b.remoteName, "");
    });
    return Array.from(map.entries()).map(([name, url]) => ({ name, url }));
  }, [repo]);
  const remoteBranchesForSelectedRemote = (0, import_react6.useMemo)(() => {
    if (!repo) return [];
    const prefix = `${remoteName}/`;
    return repo.branches.filter((b) => b.kind === "remote" && b.name.startsWith(prefix)).map((b) => b.name.slice(prefix.length));
  }, [repo, remoteName]);
  const initializedForRef = (0, import_react6.useRef)(null);
  (0, import_react6.useEffect)(() => {
    if (!isOpen || !repo) {
      initializedForRef.current = null;
      return;
    }
    if (initializedForRef.current === repo.id) return;
    initializedForRef.current = repo.id;
    const upstreamParts = repo.upstreamBranch?.split("/") ?? [];
    const remoteNames = availableRemotes.map((r) => r.name);
    const defaultRemote = upstreamParts.length > 1 && remoteNames.includes(upstreamParts[0]) ? upstreamParts[0] : remoteNames[0] ?? "origin";
    setRemoteName(defaultRemote);
    setTargetBranch(repo.currentBranch);
    setSetUpstream(true);
    setForceWithLease(false);
    setNewRemoteOpen(availableRemotes.length === 0);
    setNewRemoteName(availableRemotes.length === 0 ? "origin" : "upstream");
    setNewRemoteUrl("");
  }, [isOpen, repo, availableRemotes]);
  if (!isOpen || !repo) return null;
  const hasCommits = repo.commits.length > 0;
  const hasSelectedRemote = availableRemotes.some((r) => r.name === remoteName);
  const trimmedTarget = targetBranch.trim();
  const isNewRemoteBranch = trimmedTarget.length > 0 && !remoteBranchesForSelectedRemote.includes(trimmedTarget);
  const unpushedCommits = repo.ahead > 0 ? repo.commits.slice(0, repo.ahead) : [];
  const headCommit = repo.commits[0];
  const refspec = trimmedTarget && trimmedTarget !== repo.currentBranch ? `${repo.currentBranch}:${trimmedTarget}` : repo.currentBranch;
  const cliPreview = `git push${setUpstream ? " -u" : ""}${forceWithLease ? " --force-with-lease" : ""} ${remoteName} ${refspec}`;
  const handleSaveRemote = async () => {
    if (!onAddRemote || !newRemoteName.trim() || !newRemoteUrl.trim()) return;
    setAddingRemote(true);
    try {
      await onAddRemote(repo.id, newRemoteName.trim(), newRemoteUrl.trim());
      setRemoteName(newRemoteName.trim());
      setNewRemoteOpen(false);
    } finally {
      setAddingRemote(false);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasCommits || !hasSelectedRemote || !trimmedTarget || !remoteName.trim()) return;
    onConfirmPush(
      repo.id,
      remoteName.trim(),
      trimmedTarget,
      setUpstream,
      forceWithLease
    );
    onClose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "w-full max-w-2xl bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-4 py-3 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Upload, { className: "w-4 h-4 text-[#3574F0] shrink-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("h2", { className: "text-sm font-semibold text-[#DFE1E5] truncate", children: [
          "Push \u5206\u652F\u5230\u8FDC\u7A0B\u4ED3\u5E93 \xB7 ",
          repo.name
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer",
          children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("form", { onSubmit: handleSubmit, className: "p-4 space-y-4", children: [
      !hasCommits && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-2 rounded bg-[#48272B]/70 border border-[#F75464]/40 text-xs text-[#F75464] flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u5F53\u524D\u4ED3\u5E93\u5C1A\u65E0\u4EFB\u4F55\u63D0\u4EA4\u8BB0\u5F55\uFF08Unborn HEAD\uFF09\uFF0C\u8BF7\u5148\u5B8C\u6210\u9996\u6B21 Commit \u540E\u518D\u63A8\u9001\u3002" })
      ] }),
      (availableRemotes.length === 0 || newRemoteOpen) && onAddRemote && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "p-3 rounded bg-[#1E1F22] border border-[#3574F0]/50 space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center justify-between text-xs text-[#DFE1E5]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: availableRemotes.length === 0 ? "\u5F53\u524D\u4ED3\u5E93\u5C1A\u672A\u914D\u7F6E Remote \u8FDC\u7AEF\u5730\u5740\uFF0C\u8BF7\u5148\u6DFB\u52A0\uFF1A" : "\u6DFB\u52A0\u6216\u66F4\u65B0 Git Remote" }),
          availableRemotes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setNewRemoteOpen(false),
              className: "text-[11px] text-[#868A91] hover:text-white cursor-pointer",
              children: "\u6536\u8D77"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              type: "text",
              value: newRemoteName,
              onChange: (e) => setNewRemoteName(e.target.value),
              placeholder: "origin",
              className: "w-24 h-8 px-2 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              type: "text",
              value: newRemoteUrl,
              onChange: (e) => setNewRemoteUrl(e.target.value),
              placeholder: "https://... \u6216 git@... \u6216\u672C\u5730 bare \u4ED3\u5E93\u8DEF\u5F84",
              className: "flex-1 min-w-[200px] h-8 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              disabled: addingRemote || !newRemoteName.trim() || !newRemoteUrl.trim(),
              onClick: handleSaveRemote,
              className: "h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs text-white cursor-pointer",
              children: addingRemote ? "\u4FDD\u5B58\u4E2D..." : "\u6DFB\u52A0 Remote"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "p-3 rounded bg-[#1E1F22] border border-[#393B40] space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-2 text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#2B2D30] border border-[#393B40] font-mono text-[#548AF7] shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(GitBranch, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: repo.currentBranch })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ArrowRight, { className: "w-4 h-4 text-[#868A91] shrink-0" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "select",
            {
              value: remoteName,
              onChange: (e) => setRemoteName(e.target.value),
              disabled: availableRemotes.length === 0,
              className: "h-8 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs font-mono text-[#9876AA] focus:outline-none focus:border-[#3574F0] cursor-pointer disabled:opacity-50",
              children: availableRemotes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "", children: "\u672A\u914D\u7F6E Remote" }) : availableRemotes.map((rem) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: rem.name, className: "bg-[#2B2D30] text-[#DFE1E5]", children: rem.name }, rem.name))
            }
          ),
          onAddRemote && availableRemotes.length > 0 && !newRemoteOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setNewRemoteOpen(true),
              title: "\u6DFB\u52A0\u65B0\u7684 Remote",
              className: "h-8 w-8 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] flex items-center justify-center text-[#9DA0A8] hover:text-white cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Plus, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-mono text-[#6F737A]", children: ":" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex-1 min-w-[180px] relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                list: `remote-branches-${repo.id}`,
                value: targetBranch,
                onChange: (e) => setTargetBranch(e.target.value),
                placeholder: "\u8F93\u5165\u76EE\u6807\u8FDC\u7A0B\u5206\u652F\u540D\uFF08\u53EF\u65B0\u5EFA\uFF09...",
                required: true,
                className: "w-full h-8 px-2.5 rounded bg-[#2B2D30] border border-[#3574F0] text-xs font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("datalist", { id: `remote-branches-${repo.id}`, children: remoteBranchesForSelectedRemote.map((b) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: b }, b)) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 text-[11px]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "text-[#868A91] truncate", children: headCommit ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            "\u5F53\u524D HEAD: ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-mono text-[#DFE1E5]", children: headCommit.shortHash }),
            " ",
            "\xB7 ",
            headCommit.subject
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u5F53\u524D HEAD: \u5C1A\u65E0\u63D0\u4EA4" }) }),
          trimmedTarget && hasSelectedRemote && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "span",
            {
              className: `font-mono shrink-0 ${isNewRemoteBranch ? "text-[#57965C]" : "text-[#548AF7]"}`,
              children: isNewRemoteBranch ? `+ \u5C06\u5728 ${remoteName} \u65B0\u5EFA\u5206\u652F ${trimmedTarget}` : `\u5C06\u63A8\u9001\u81F3\u5DF2\u6709\u5206\u652F ${remoteName}/${trimmedTarget}`
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "border border-[#393B40] rounded bg-[#1E1F22] overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between text-[11px] text-[#9DA0A8]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u5F85\u63A8\u9001\u63D0\u4EA4\u8BB0\u5F55" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-mono tabular-nums", children: unpushedCommits.length > 0 ? `${unpushedCommits.length} \u4E2A\u672A\u63A8\u9001\u63D0\u4EA4` : "0 \u4E2A\u65B0\u589E\u63D0\u4EA4\uFF08\u652F\u6301\u76F4\u63A5\u63A8\u9001\u5F53\u524D\u5206\u652F\u5FEB\u7167\uFF09" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "max-h-40 overflow-y-auto divide-y divide-[#323438]", children: unpushedCommits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-4 text-xs text-[#9DA0A8]", children: [
          "\u5F53\u524D\u672C\u5730\u5206\u652F\u76F8\u5BF9\u4E0A\u6E38\u65E0\u65B0\u589E\u63D0\u4EA4\uFF1B\u53EF\u76F4\u63A5\u5C06\u672C\u5730",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-mono text-[#548AF7]", children: repo.currentBranch }),
          " ",
          "\u6700\u65B0\u6307\u5411 (",
          headCommit?.shortHash,
          ") \u63A8\u9001\u5230",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "font-mono text-[#57965C]", children: [
            remoteName,
            "/",
            trimmedTarget || "..."
          ] }),
          "\u3002"
        ] }) : unpushedCommits.map((c) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "div",
          {
            className: "px-3 py-2 flex items-center justify-between gap-3 text-xs",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-mono text-[11px] text-[#548AF7] shrink-0", children: c.shortHash }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[#DFE1E5] truncate", children: c.subject })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "text-[11px] text-[#868A91] shrink-0", children: [
                c.author,
                " \xB7 ",
                c.timestamp
              ] })
            ]
          },
          c.hash
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-5 text-xs text-[#DFE1E5]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "checkbox",
                checked: setUpstream,
                onChange: (e) => setSetUpstream(e.target.checked),
                className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u8BBE\u4E3A\u4E0A\u6E38\u8DDF\u8E2A\u5206\u652F (-u / --set-upstream)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "checkbox",
                checked: forceWithLease,
                onChange: (e) => setForceWithLease(e.target.checked),
                className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[#E0A545]", children: "Force Push (--force-with-lease)" })
          ] })
        ] }),
        !isNewRemoteBranch && repo.behind > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-2 rounded bg-[#3A311D]/60 border border-[#E0A545]/40 text-[11px] text-[#E0A545] flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
              "\u8FDC\u7A0B\u5206\u652F ",
              remoteName,
              "/",
              trimmedTarget,
              " \u4E0E\u672C\u5730\u5B58\u5728\u5206\u53C9\uFF08\u843D\u540E \u2193",
              repo.behind,
              "\uFF0C\u5982 Amend/Rebase \u6539\u5199\u4E86\u5DF2\u63A8\u9001\u63D0\u4EA4\uFF09\u3002",
              forceWithLease ? " \u5DF2\u542F\u7528\u5B89\u5168\u5F3A\u63A8\u8986\u76D6\u8FDC\u7AEF\u3002" : " \u666E\u901A Push \u5C06\u88AB\u62D2\u7EDD\uFF0C\u8BF7\u52FE\u9009 Force Push\u3002"
            ] })
          ] }),
          !forceWithLease && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setForceWithLease(true),
              className: "px-2 py-0.5 rounded bg-[#E0A545] text-[#1E1F22] font-medium shrink-0 cursor-pointer",
              children: "\u542F\u7528\u5F3A\u63A8"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 py-2 rounded bg-[#1E1F22] border border-[#323438] text-[11px] font-mono text-[#868A91] truncate", children: [
          "> ",
          cliPreview
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center justify-end gap-2 pt-2 border-t border-[#393B40]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] cursor-pointer",
            children: "\u53D6\u6D88"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "submit",
            disabled: !hasCommits || !hasSelectedRemote || !trimmedTarget,
            className: `h-8 px-4 rounded disabled:opacity-45 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer ${forceWithLease ? "bg-[#D97706] hover:bg-[#E0A545]" : "bg-[#3574F0] hover:bg-[#4682FA]"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Upload, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: isNewRemoteBranch ? "\u63A8\u9001\u5E76\u65B0\u5EFA\u8FDC\u7A0B\u5206\u652F" : forceWithLease ? "Force Push (--force-with-lease)" : "Push" })
            ]
          }
        )
      ] })
    ] })
  ] }) });
};

// src/components/pycharm/PyCharmGitWorkbench.tsx
var import_react10 = require("react");

// src/utils/fileTree.ts
function finalizeNode(node) {
  let curr = node;
  const labelParts = [curr.name];
  while (curr.files.length === 0 && curr.dirs.size === 1) {
    const onlyChild = curr.dirs.values().next().value;
    labelParts.push(onlyChild.name);
    curr = onlyChild;
  }
  const dirs = Array.from(curr.dirs.values()).map(finalizeNode).sort((a, b) => a.label.localeCompare(b.label));
  const files = [...curr.files].sort((a, b) => {
    const nameA = a.path.split("/").pop() ?? a.path;
    const nameB = b.path.split("/").pop() ?? b.path;
    return nameA.localeCompare(nameB);
  });
  const allFiles = [];
  for (const d of dirs) {
    allFiles.push(...d.allFiles);
  }
  allFiles.push(...files);
  return {
    path: curr.path,
    label: labelParts.join("/"),
    dirs,
    files,
    allFiles
  };
}
function buildCompactDirectoryTree(files) {
  const rootDirs = /* @__PURE__ */ new Map();
  const rootFiles = [];
  for (const file of files) {
    const normalized = file.path.replace(/\\/g, "/").replace(/^\/+/, "");
    const segments = normalized.split("/").filter(Boolean);
    if (segments.length <= 1) {
      rootFiles.push(file);
      continue;
    }
    const dirSegments = segments.slice(0, -1);
    let currentMap = rootDirs;
    let currentPath = "";
    let targetDir = null;
    for (const seg of dirSegments) {
      currentPath = currentPath ? `${currentPath}/${seg}` : seg;
      let existing = currentMap.get(seg);
      if (!existing) {
        existing = {
          name: seg,
          path: currentPath,
          dirs: /* @__PURE__ */ new Map(),
          files: []
        };
        currentMap.set(seg, existing);
      }
      targetDir = existing;
      currentMap = existing.dirs;
    }
    if (targetDir) {
      targetDir.files.push(file);
    }
  }
  const dirs = Array.from(rootDirs.values()).map(finalizeNode).sort((a, b) => a.label.localeCompare(b.label));
  rootFiles.sort((a, b) => a.path.localeCompare(b.path));
  return { dirs, rootFiles };
}

// src/components/pycharm/DiffViewer.tsx
var import_react7 = require("react");

// src/utils/inlineDiff.ts
function tokenizeLine(str) {
  return str.match(/[A-Za-z0-9_\u4e00-\u9fa5]+|\s+|[^\sA-Za-z0-9_\u4e00-\u9fa5]/g) ?? [];
}
function mergeSegments(raw) {
  const merged = [];
  for (const seg of raw) {
    if (!seg.text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.changed === seg.changed) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}
function computeInlineDiff(oldStr, newStr) {
  if (oldStr === newStr) {
    return {
      oldSegments: [{ text: oldStr, changed: false }],
      newSegments: [{ text: newStr, changed: false }]
    };
  }
  if (oldStr.length > 1200 || newStr.length > 1200) {
    let prefix = 0;
    const minLen = Math.min(oldStr.length, newStr.length);
    while (prefix < minLen && oldStr[prefix] === newStr[prefix]) prefix++;
    let suffix = 0;
    while (suffix < minLen - prefix && oldStr[oldStr.length - 1 - suffix] === newStr[newStr.length - 1 - suffix]) {
      suffix++;
    }
    const oldMid = oldStr.slice(prefix, oldStr.length - suffix);
    const newMid = newStr.slice(prefix, newStr.length - suffix);
    return {
      oldSegments: mergeSegments([
        { text: oldStr.slice(0, prefix), changed: false },
        { text: oldMid, changed: true },
        { text: suffix > 0 ? oldStr.slice(oldStr.length - suffix) : "", changed: false }
      ]),
      newSegments: mergeSegments([
        { text: newStr.slice(0, prefix), changed: false },
        { text: newMid, changed: true },
        { text: suffix > 0 ? newStr.slice(newStr.length - suffix) : "", changed: false }
      ])
    };
  }
  const a = tokenizeLine(oldStr);
  const b = tokenizeLine(newStr);
  let start = 0;
  const minTokens = Math.min(a.length, b.length);
  while (start < minTokens && a[start] === b[start]) start++;
  let endA = a.length - 1;
  let endB = b.length - 1;
  while (endA >= start && endB >= start && a[endA] === b[endB]) {
    endA--;
    endB--;
  }
  const prefixText = a.slice(0, start).join("");
  const suffixText = a.slice(endA + 1).join("");
  const midA = a.slice(start, endA + 1);
  const midB = b.slice(start, endB + 1);
  if (midA.length * midB.length > 2e4) {
    return {
      oldSegments: mergeSegments([
        { text: prefixText, changed: false },
        { text: midA.join(""), changed: true },
        { text: suffixText, changed: false }
      ]),
      newSegments: mergeSegments([
        { text: prefixText, changed: false },
        { text: midB.join(""), changed: true },
        { text: suffixText, changed: false }
      ])
    };
  }
  const m = midA.length;
  const n = midB.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i2 = m - 1; i2 >= 0; i2--) {
    for (let j2 = n - 1; j2 >= 0; j2--) {
      if (midA[i2] === midB[j2]) {
        dp[i2][j2] = dp[i2 + 1][j2 + 1] + 1;
      } else {
        dp[i2][j2] = dp[i2 + 1][j2] >= dp[i2][j2 + 1] ? dp[i2 + 1][j2] : dp[i2][j2 + 1];
      }
    }
  }
  const oldSegs = [{ text: prefixText, changed: false }];
  const newSegs = [{ text: prefixText, changed: false }];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (midA[i] === midB[j]) {
      oldSegs.push({ text: midA[i], changed: false });
      newSegs.push({ text: midB[j], changed: false });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      oldSegs.push({ text: midA[i], changed: true });
      i++;
    } else {
      newSegs.push({ text: midB[j], changed: true });
      j++;
    }
  }
  while (i < m) {
    oldSegs.push({ text: midA[i++], changed: true });
  }
  while (j < n) {
    newSegs.push({ text: midB[j++], changed: true });
  }
  oldSegs.push({ text: suffixText, changed: false });
  newSegs.push({ text: suffixText, changed: false });
  return {
    oldSegments: mergeSegments(oldSegs),
    newSegments: mergeSegments(newSegs)
  };
}
function isWhitespaceOnlyChange(a, b) {
  return a.replace(/\s+/g, "") === b.replace(/\s+/g, "");
}
function buildAlignedSplitRows(lines, ignoreWhitespace = false) {
  const rows = [];
  let i = 0;
  while (i < lines.length) {
    const curr = lines[i];
    if (curr.type !== "del" && curr.type !== "add") {
      rows.push({ left: curr, right: curr });
      i++;
      continue;
    }
    const dels = [];
    const adds = [];
    while (i < lines.length && lines[i].type === "del") {
      dels.push(lines[i++]);
    }
    while (i < lines.length && lines[i].type === "add") {
      adds.push(lines[i++]);
    }
    const count = Math.max(dels.length, adds.length);
    for (let k = 0; k < count; k++) {
      const left = dels[k] ?? null;
      const right = adds[k] ?? null;
      if (left && right) {
        const wsOnly = isWhitespaceOnlyChange(left.content, right.content);
        if (ignoreWhitespace && wsOnly) {
          rows.push({ left, right, whitespaceOnly: true });
        } else {
          const { oldSegments, newSegments } = computeInlineDiff(left.content, right.content);
          rows.push({
            left,
            right,
            leftSegments: oldSegments,
            rightSegments: newSegments,
            whitespaceOnly: wsOnly
          });
        }
      } else {
        rows.push({ left, right });
      }
    }
  }
  return rows;
}
function buildUnifiedAnnotatedLines(lines, ignoreWhitespace = false) {
  const result = [];
  let i = 0;
  while (i < lines.length) {
    const curr = lines[i];
    if (curr.type !== "del" && curr.type !== "add") {
      result.push({ line: curr });
      i++;
      continue;
    }
    const dels = [];
    const adds = [];
    while (i < lines.length && lines[i].type === "del") {
      dels.push(lines[i++]);
    }
    while (i < lines.length && lines[i].type === "add") {
      adds.push(lines[i++]);
    }
    const pairCount = Math.min(dels.length, adds.length);
    const delMeta = [];
    const addMeta = [];
    for (let k = 0; k < pairCount; k++) {
      const wsOnly = isWhitespaceOnlyChange(dels[k].content, adds[k].content);
      if (ignoreWhitespace && wsOnly) {
        delMeta.push({ wsOnly: true });
        addMeta.push({ wsOnly: true });
      } else {
        const { oldSegments, newSegments } = computeInlineDiff(dels[k].content, adds[k].content);
        delMeta.push({ segments: oldSegments, wsOnly });
        addMeta.push({ segments: newSegments, wsOnly });
      }
    }
    dels.forEach((line, idx) => {
      const meta = delMeta[idx];
      if (ignoreWhitespace && meta?.wsOnly) return;
      result.push({
        line,
        segments: meta?.segments,
        whitespaceOnly: meta?.wsOnly
      });
    });
    adds.forEach((line, idx) => {
      const meta = addMeta[idx];
      if (ignoreWhitespace && meta?.wsOnly) {
        result.push({
          line: { ...line, type: "context" },
          whitespaceOnly: true
        });
        return;
      }
      result.push({
        line,
        segments: meta?.segments,
        whitespaceOnly: meta?.wsOnly
      });
    });
  }
  return result;
}
function parseConflictBlocks(text) {
  const lines = text.split("\n");
  const blocks = [];
  let i = 0;
  let blockIdx = 0;
  while (i < lines.length) {
    if (lines[i].startsWith("<<<<<<<")) {
      const startLine = i;
      const localLabel = lines[i].slice(7).trim() || "Local";
      const localLines = [];
      const remoteLines = [];
      let state = "local";
      let remoteLabel = "Remote";
      let j = i + 1;
      let closed = false;
      while (j < lines.length) {
        const l = lines[j];
        if (l.startsWith("|||||||") && state === "local") {
          state = "base";
        } else if (l.startsWith("=======") && (state === "local" || state === "base")) {
          state = "remote";
        } else if (l.startsWith(">>>>>>>") && state === "remote") {
          remoteLabel = l.slice(7).trim() || "Remote";
          closed = true;
          break;
        } else if (state === "local") {
          localLines.push(l);
        } else if (state === "remote") {
          remoteLines.push(l);
        }
        j++;
      }
      if (closed) {
        blocks.push({
          index: blockIdx++,
          startLine,
          endLine: j,
          localLabel,
          remoteLabel,
          localLines,
          remoteLines
        });
        i = j + 1;
        continue;
      }
    }
    i++;
  }
  return blocks;
}
function applyConflictBlockChoice(text, targetBlockIndex, choice) {
  const blocks = parseConflictBlocks(text);
  const block = blocks.find((b) => b.index === targetBlockIndex);
  if (!block) return text;
  const lines = text.split("\n");
  const replacement = choice === "local" ? block.localLines : choice === "remote" ? block.remoteLines : [...block.localLines, ...block.remoteLines];
  lines.splice(block.startLine, block.endLine - block.startLine + 1, ...replacement);
  return lines.join("\n");
}

// src/components/pycharm/DiffViewer.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function mergeBothConflictLines(resultLines, localLines, remoteLines) {
  const hasMarkers = resultLines.some(
    (l) => l.startsWith("<<<<<<<") || l.startsWith("=======") || l.startsWith(">>>>>>>")
  );
  if (hasMarkers) {
    const merged = [];
    for (const line of resultLines) {
      if (line.startsWith("<<<<<<<") || line.startsWith("=======") || line.startsWith(">>>>>>>") || line.startsWith("|||||||")) {
        continue;
      }
      merged.push(line);
    }
    return merged.join("\n");
  }
  return [...localLines, ...remoteLines].join("\n");
}
function renderSegmentedText(content, segments, highlightClass) {
  if (!segments || segments.length === 0) {
    return content;
  }
  return segments.map(
    (seg, i) => seg.changed ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `${highlightClass} rounded-[2px]`, children: seg.text }, i) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react7.Fragment, { children: seg.text }, i)
  );
}
var DiffViewer = ({
  title,
  file,
  isWorkingTree,
  fileCheckState = "none",
  onToggleFileCheck,
  excludedHunkIds,
  onToggleHunkCheck,
  onRollbackHunk,
  onResolveConflict,
  onOpenSourceFile,
  onBack,
  backLabel,
  fileIndex,
  fileCount,
  onPrevFile,
  onNextFile
}) => {
  const containerRef = (0, import_react7.useRef)(null);
  const hunkRefs = (0, import_react7.useRef)([]);
  const [containerWidth, setContainerWidth] = (0, import_react7.useState)(0);
  const [viewModeOverride, setViewModeOverride] = (0, import_react7.useState)(null);
  const [ignoreWhitespace, setIgnoreWhitespace] = (0, import_react7.useState)(false);
  const [activeHunkIdx, setActiveHunkIdx] = (0, import_react7.useState)(0);
  const [confirmRollbackHunkId, setConfirmRollbackHunkId] = (0, import_react7.useState)(null);
  const [resultDraft, setResultDraft] = (0, import_react7.useState)("");
  (0, import_react7.useEffect)(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    setContainerWidth(el.clientWidth);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const isNarrow = containerWidth > 0 && containerWidth < 620;
  const viewMode = viewModeOverride ?? (isNarrow ? "unified" : "split");
  const gitFile = file && "id" in file ? file : null;
  const conflict = gitFile?.conflict;
  const firstChangedLine = (0, import_react7.useMemo)(() => {
    if (!file) return void 0;
    for (const h of file.hunks) {
      const added = h.lines.find((l) => l.type === "add" && l.newLine);
      if (added?.newLine) return added.newLine;
      if (h.newStart > 0) return h.newStart;
    }
    return void 0;
  }, [file]);
  (0, import_react7.useEffect)(() => {
    setActiveHunkIdx(0);
    setConfirmRollbackHunkId(null);
    hunkRefs.current = [];
  }, [file?.path]);
  (0, import_react7.useEffect)(() => {
    if (conflict) {
      setResultDraft(conflict.resultLines.join("\n"));
    }
  }, [conflict, gitFile?.id]);
  const conflictBlocks = (0, import_react7.useMemo)(
    () => conflict && !conflict.resolved ? parseConflictBlocks(resultDraft) : [],
    [conflict, resultDraft]
  );
  const jumpToHunk = (nextIdx) => {
    if (!file || file.hunks.length === 0) return;
    const clamped = (nextIdx % file.hunks.length + file.hunks.length) % file.hunks.length;
    setActiveHunkIdx(clamped);
    const target = hunkRefs.current[clamped];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const canStepFiles = typeof fileIndex === "number" && typeof fileCount === "number" && fileCount > 1 && Boolean(onPrevFile) && Boolean(onNextFile);
  if (!file) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        ref: containerRef,
        className: "h-full flex flex-col items-center justify-center bg-[#1E1F22] p-4 text-center text-xs text-[#6F737A] gap-2",
        children: [
          onBack && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: onBack,
              className: "h-7 px-2.5 rounded bg-[#2B2D30] hover:bg-[#323438] text-xs text-[#DFE1E5] flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: backLabel || "\u8FD4\u56DE" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: "\u4ECE\u53D8\u66F4\u5217\u8868\u6216\u63D0\u4EA4\u8BB0\u5F55\u4E2D\u9009\u62E9\u6587\u4EF6\u4EE5\u67E5\u770B Diff \u5BF9\u6BD4" })
        ]
      }
    );
  }
  if (gitFile && conflict && !conflict.resolved) {
    const narrowConflict = containerWidth > 0 && containerWidth < 720;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { ref: containerRef, className: "h-full flex flex-col bg-[#1E1F22] min-h-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
          onBack && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: onBack,
              className: "h-6 px-1.5 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: backLabel || "\u8FD4\u56DE" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-[#F75464] shrink-0" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-xs font-mono font-medium text-[#DFE1E5] truncate", children: file.path }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[11px] text-[#F75464] whitespace-nowrap", children: conflictBlocks.length > 0 ? `\u5269\u4F59 ${conflictBlocks.length} \u5904\u51B2\u7A81\u5757` : "\u4E09\u65B9\u51B2\u7A81\u89E3\u51B3" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap items-center gap-1 shrink-0", children: [
          onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => onOpenSourceFile(file.path),
              title: "\u4F7F\u7528\u6587\u4EF6\u67E5\u770B\u5668\u6253\u5F00\u6E90\u6587\u4EF6",
              className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(FileCode2, { className: "w-3 h-3" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u6E90\u6587\u4EF6" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setResultDraft(conflict.localLines.join("\n")),
              className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#548AF7] cursor-pointer",
              children: "\u5168\u90E8\u91C7\u7528\u672C\u5730"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setResultDraft(conflict.remoteLines.join("\n")),
              className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#57965C] cursor-pointer",
              children: "\u5168\u90E8\u91C7\u7528\u8FDC\u7A0B"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setResultDraft(
                mergeBothConflictLines(
                  conflict.resultLines,
                  conflict.localLines,
                  conflict.remoteLines
                )
              ),
              className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#E0A545] cursor-pointer",
              children: "\u5408\u5E76\u53CC\u65B9"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => onResolveConflict?.(gitFile.id, resultDraft.split("\n")),
              className: "h-6 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] font-medium text-white flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Check, { className: "w-3 h-3" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u5E94\u7528\u5E76\u6807\u8BB0\u5DF2\u89E3\u51B3" })
              ]
            }
          )
        ] })
      ] }),
      conflictBlocks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "px-3 py-1.5 border-b border-[#393B40] bg-[#222429] space-y-1 max-h-36 overflow-y-auto shrink-0", children: conflictBlocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: "flex flex-wrap items-center justify-between gap-2 px-2 py-1 rounded bg-[#2B2D30] text-[11px]",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 min-w-0 font-mono", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[#F75464] font-medium shrink-0", children: [
                "\u51B2\u7A81\u5757 #",
                block.index + 1
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[#868A91] tabular-nums shrink-0", children: [
                "L",
                block.startLine + 1,
                "\u2013",
                block.endLine + 1
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[#9DA0A8] truncate", children: [
                "\u672C\u5730 ",
                block.localLines.length,
                " \u884C \xB7 \u8FDC\u7A0B ",
                block.remoteLines.length,
                " \u884C"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setResultDraft(
                    (prev) => applyConflictBlockChoice(prev, block.index, "local")
                  ),
                  className: "h-5 px-2 rounded bg-[#548AF7]/15 hover:bg-[#548AF7]/30 text-[#548AF7] cursor-pointer",
                  children: "\u91C7\u7528\u672C\u5730"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setResultDraft(
                    (prev) => applyConflictBlockChoice(prev, block.index, "remote")
                  ),
                  className: "h-5 px-2 rounded bg-[#57965C]/15 hover:bg-[#57965C]/30 text-[#57965C] cursor-pointer",
                  children: "\u91C7\u7528\u8FDC\u7A0B"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setResultDraft(
                    (prev) => applyConflictBlockChoice(prev, block.index, "both")
                  ),
                  className: "h-5 px-2 rounded bg-[#E0A545]/15 hover:bg-[#E0A545]/30 text-[#E0A545] cursor-pointer",
                  children: "\u4E24\u8005\u4FDD\u7559"
                }
              )
            ] })
          ]
        },
        `${block.startLine}-${block.endLine}`
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: `flex-1 min-h-0 ${narrowConflict ? "flex flex-col divide-y divide-[#393B40] overflow-y-auto" : "grid grid-cols-3 divide-x divide-[#393B40] overflow-hidden"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `flex flex-col ${narrowConflict ? "min-h-[140px]" : "min-h-0"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#548AF7] flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "truncate", children: conflict.localLabel }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "Local" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex-1 overflow-auto p-2 font-mono text-[12px] leading-5", children: conflict.localLines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex hover:bg-[#26282E]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-7 text-right pr-2 text-[#6F737A] select-none tabular-nums", children: i + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[#DFE1E5] whitespace-pre", children: line })
              ] }, i)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                className: `flex flex-col bg-[#1B1C1F] ${narrowConflict ? "min-h-[180px]" : "min-h-0"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#E0A545] flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(GitMerge, { className: "w-3 h-3" }),
                    "Result (\u53EF\u624B\u52A8\u7F16\u8F91)"
                  ] }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "textarea",
                    {
                      value: resultDraft,
                      onChange: (e) => setResultDraft(e.target.value),
                      spellCheck: false,
                      className: "flex-1 w-full p-2.5 bg-transparent font-mono text-[12px] leading-5 text-[#DFE1E5] focus:outline-none resize-none"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `flex flex-col ${narrowConflict ? "min-h-[140px]" : "min-h-0"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#57965C] flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "truncate", children: conflict.remoteLabel }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "Remote" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex-1 overflow-auto p-2 font-mono text-[12px] leading-5", children: conflict.remoteLines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex hover:bg-[#26282E]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-7 text-right pr-2 text-[#6F737A] select-none tabular-nums", children: i + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[#DFE1E5] whitespace-pre", children: line })
              ] }, i)) })
            ] })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { ref: containerRef, className: "h-full flex flex-col bg-[#1E1F22] min-h-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-2.5 sm:px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1.5 min-w-0 flex-1", children: [
        onBack && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            onClick: onBack,
            title: backLabel || "\u8FD4\u56DE",
            className: "h-6 px-1.5 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden sm:inline", children: backLabel || "\u8FD4\u56DE" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[11px] text-[#868A91] shrink-0 hidden md:inline", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[#4E5157] shrink-0 hidden md:inline", "aria-hidden": "true", children: "/" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-xs font-mono font-medium text-[#DFE1E5] truncate", title: file.path, children: file.path }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[11px] font-mono tabular-nums text-[#57965C] shrink-0", children: [
          "+",
          file.additions
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[11px] font-mono tabular-nums text-[#F75464] shrink-0", children: [
          "-",
          file.deletions
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
        isWorkingTree && gitFile && onToggleFileCheck && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "label",
          {
            title: fileCheckState === "all" ? "\u5DF2\u5168\u9009\u6B64\u6587\u4EF6\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4\uFF08\u70B9\u51FB\u53D6\u6D88\uFF09" : fileCheckState === "partial" ? "\u5DF2\u52FE\u9009\u90E8\u5206\u4EE3\u7801\u5757\uFF08\u70B9\u51FB\u5168\u9009\u6B64\u6587\u4EF6\uFF09" : "\u52FE\u9009\u4EE5\u5C06\u6B64\u6587\u4EF6\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4",
            className: "h-6 px-2 mr-0.5 rounded bg-[#1E1F22] border border-[#393B40] hover:border-[#4E5157] text-[11px] text-[#DFE1E5] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 select-none transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "checkbox",
                  ref: (el) => {
                    if (el) el.indeterminate = fileCheckState === "partial";
                  },
                  checked: fileCheckState === "all",
                  onChange: () => onToggleFileCheck(gitFile.id),
                  className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4" })
            ]
          }
        ),
        canStepFiles && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-0.5 pr-1 mr-0.5 border-r border-[#393B40]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: onPrevFile,
              title: "\u4E0A\u4E00\u4E2A\u53D8\u66F4\u6587\u4EF6",
              className: "h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronLeft, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[10px] font-mono tabular-nums text-[#868A91] px-0.5", children: [
            (fileIndex ?? 0) + 1,
            "/",
            fileCount
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: onNextFile,
              title: "\u4E0B\u4E00\u4E2A\u53D8\u66F4\u6587\u4EF6",
              className: "h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        file.hunks.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-0.5 pr-1 mr-0.5 border-r border-[#393B40]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => jumpToHunk(activeHunkIdx - 1),
              title: "\u4E0A\u4E00\u4E2A\u53D8\u66F4\u5757 (Hunk)",
              className: "h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ArrowUp, { className: "w-3 h-3" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "text-[10px] font-mono tabular-nums text-[#868A91] px-0.5", children: [
            "H",
            activeHunkIdx + 1,
            "/",
            file.hunks.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => jumpToHunk(activeHunkIdx + 1),
              title: "\u4E0B\u4E00\u4E2A\u53D8\u66F4\u5757 (Hunk)",
              className: "h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ArrowDown, { className: "w-3 h-3" })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => setIgnoreWhitespace((v) => !v),
            title: ignoreWhitespace ? "\u5DF2\u5FFD\u7565\u7EAF\u7A7A\u767D\u5B57\u7B26\u5DEE\u5F02\uFF08\u70B9\u51FB\u6062\u590D\u663E\u793A\uFF09" : "\u5FFD\u7565\u7EAF\u7A7A\u767D\u5B57\u7B26\u5DEE\u5F02",
            className: `h-6 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${ignoreWhitespace ? "bg-[#2E436E] text-white" : "text-[#9DA0A8] hover:text-white hover:bg-[#323438]"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Space, { className: "w-3 h-3" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden lg:inline", children: "\u5FFD\u7565\u7A7A\u767D" })
            ]
          }
        ),
        onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => onOpenSourceFile(file.path, firstChangedLine),
            title: firstChangedLine ? `\u5728\u6587\u4EF6\u67E5\u770B\u5668\u4E2D\u6253\u5F00\u6E90\u6587\u4EF6 (\u5B9A\u4F4D\u5230\u7B2C ${firstChangedLine} \u884C)` : "\u5728\u6587\u4EF6\u67E5\u770B\u5668\u4E2D\u6253\u5F00\u6E90\u6587\u4EF6",
            className: "h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(FileCode2, { className: "w-3 h-3 text-[#548AF7]" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden sm:inline", children: "\u6E90\u6587\u4EF6" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-0.5 p-0.5 rounded bg-[#1E1F22] shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => setViewModeOverride("split"),
              title: "\u5206\u680F\u5BF9\u6BD4\u89C6\u56FE",
              className: `h-5 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${viewMode === "split" ? "bg-[#2E436E] text-white" : "text-[#868A91] hover:text-white"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Columns2, { className: "w-3 h-3" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden md:inline", children: "\u5206\u680F" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => setViewModeOverride("unified"),
              title: "\u7EDF\u4E00\u89C6\u56FE",
              className: `h-5 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${viewMode === "unified" ? "bg-[#2E436E] text-white" : "text-[#868A91] hover:text-white"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Rows3, { className: "w-3 h-3" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "hidden md:inline", children: "\u7EDF\u4E00" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex-1 overflow-auto font-mono text-[12px] leading-5", children: file.hunks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "p-6 text-center text-xs font-sans text-[#868A91]", children: conflict?.resolved ? "\u51B2\u7A81\u5DF2\u89E3\u51B3\u5E76\u6682\u5B58\uFF0C\u53EF\u7EE7\u7EED\u5B8C\u6210\u5408\u5E76\u6216\u63D0\u4EA4\u3002" : "\u8BE5\u6587\u4EF6\u4EC5\u5305\u542B\u5143\u6570\u636E\u6216\u65E0\u884C\u7EA7\u6587\u672C\u5DEE\u5F02\u7247\u6BB5\u3002" }) : file.hunks.map((hunk, hunkIdx) => {
      const unifiedLines = viewMode === "unified" ? buildUnifiedAnnotatedLines(hunk.lines, ignoreWhitespace) : [];
      const splitRows = viewMode === "split" ? buildAlignedSplitRows(hunk.lines, ignoreWhitespace) : [];
      const isMultiHunk = file.hunks.length > 1;
      const isHunkIncluded = isWorkingTree && gitFile ? fileCheckState === "all" ? true : fileCheckState === "none" ? false : !(excludedHunkIds?.has(hunk.id) ?? false) : true;
      const isConfirmingRollback = confirmRollbackHunkId === hunk.id;
      const dimHunkLines = isWorkingTree && gitFile && isMultiHunk && !isHunkIncluded;
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          ref: (el) => {
            hunkRefs.current[hunkIdx] = el;
          },
          className: "group/hunk border-b border-[#323438]",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-3 py-1 bg-[#26282E] border-y border-[#323438] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#868A91]", children: [
              isWorkingTree && gitFile && isMultiHunk && onToggleHunkCheck ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "flex items-center gap-2 min-w-0 cursor-pointer select-none", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: isHunkIncluded,
                    onChange: () => onToggleHunkCheck(gitFile.id, hunk.id),
                    className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "truncate font-mono", children: hunk.header }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                  "span",
                  {
                    className: `text-[10px] font-sans whitespace-nowrap shrink-0 ${isHunkIncluded ? "text-[#548AF7]" : "text-[#6F737A]"}`,
                    children: [
                      "\xB7 ",
                      isHunkIncluded ? "\u5DF2\u5305\u542B\u6B64\u5757" : "\u672A\u5305\u542B\u6B64\u5757"
                    ]
                  }
                )
              ] }) : isWorkingTree && gitFile && !isMultiHunk ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "truncate font-mono", children: hunk.header }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[10px] font-sans text-[#6F737A] whitespace-nowrap shrink-0", children: "\xB7 \u5355\u5757\u6539\u52A8\uFF0C\u968F\u6587\u4EF6\u590D\u9009\u6846\u540C\u6B65" })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "truncate max-w-full", children: hunk.header }),
              isWorkingTree && gitFile && onRollbackHunk && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex items-center gap-1 shrink-0 font-sans", children: isConfirmingRollback ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setConfirmRollbackHunkId(null);
                      onRollbackHunk(gitFile.id, hunk.id);
                    },
                    className: "h-5 px-2 rounded bg-[#F75464] hover:bg-[#ff6978] text-[11px] font-medium text-white cursor-pointer whitespace-nowrap",
                    children: "\u786E\u8BA4\u64A4\u9500\u6B64\u5757"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setConfirmRollbackHunkId(null),
                    className: "h-5 px-1.5 rounded bg-[#1E1F22] hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white cursor-pointer whitespace-nowrap",
                    children: "\u53D6\u6D88"
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setConfirmRollbackHunkId(hunk.id),
                  title: "\u64A4\u9500\u8BE5\u4EE3\u7801\u5757\u6539\u52A8\u81F3 HEAD",
                  className: `px-2 py-0.5 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-[#F75464] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-opacity ${isNarrow ? "opacity-100" : "opacity-0 group-hover/hunk:opacity-100"}`,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RotateCcw, { className: "w-3 h-3" }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u64A4\u9500\u5757" })
                  ]
                }
              ) })
            ] }),
            viewMode === "unified" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: dimHunkLines ? "opacity-50 transition-opacity" : "transition-opacity", children: unifiedLines.map(({ line, segments }, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "div",
              {
                className: `flex ${line.type === "add" ? "bg-[#294436]/50" : line.type === "del" ? "bg-[#48272B]/50" : "hover:bg-[#26282E]"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0", children: line.oldLine ?? "" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]", children: line.newLine ?? "" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "span",
                    {
                      className: `w-5 text-center select-none shrink-0 ${line.type === "add" ? "text-[#57965C]" : line.type === "del" ? "text-[#F75464]" : "text-[#6F737A]"}`,
                      children: line.type === "add" ? "+" : line.type === "del" ? "-" : " "
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "px-2 text-[#DFE1E5] whitespace-pre", children: line.type === "del" ? renderSegmentedText(line.content, segments, "bg-[#F75464]/35 text-white") : line.type === "add" ? renderSegmentedText(line.content, segments, "bg-[#57965C]/35 text-white") : line.content })
                ]
              },
              idx
            )) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                className: `divide-y divide-[#2B2D30]/40 transition-opacity ${dimHunkLines ? "opacity-50" : ""}`,
                children: splitRows.map((row, idx) => {
                  const leftDeleted = row.left?.type === "del" && !(ignoreWhitespace && row.whitespaceOnly);
                  const rightAdded = row.right?.type === "add" && !(ignoreWhitespace && row.whitespaceOnly);
                  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-2 divide-x divide-[#323438]", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                      "div",
                      {
                        className: `flex min-w-0 ${leftDeleted ? "bg-[#48272B]/50" : row.left === null ? "bg-[#191A1D]" : ""}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]", children: row.left?.oldLine ?? "" }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto", children: row.left ? leftDeleted ? renderSegmentedText(
                            row.left.content,
                            row.leftSegments,
                            "bg-[#F75464]/35 text-white"
                          ) : row.left.content : "" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                      "div",
                      {
                        className: `flex min-w-0 ${rightAdded ? "bg-[#294436]/50" : row.right === null ? "bg-[#191A1D]" : ""}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]", children: row.right?.newLine ?? "" }),
                          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto", children: row.right ? rightAdded ? renderSegmentedText(
                            row.right.content,
                            row.rightSegments,
                            "bg-[#57965C]/35 text-white"
                          ) : row.right.content : "" })
                        ]
                      }
                    )
                  ] }, idx);
                })
              }
            )
          ]
        },
        hunk.id
      );
    }) })
  ] });
};

// src/components/pycharm/GitLogTab.tsx
var import_react8 = require("react");

// src/utils/dagLayout.ts
var LANE_PALETTE = [
  "#3574F0",
  // JetBrains Blue (mainline)
  "#57965C",
  // Semantic Green
  "#C77D55",
  // Warm Copper
  "#9876AA",
  // Soft Violet
  "#4EA9B0",
  // Teal
  "#E0A545"
  // Amber
];
function computeDagLayout(commits) {
  const hashToRow = /* @__PURE__ */ new Map();
  commits.forEach((c, idx) => hashToRow.set(c.hash, idx));
  const activeBranches = [];
  const laneColorMap = /* @__PURE__ */ new Map();
  let maxLanes = 1;
  const getLaneColor = (lane) => {
    if (!laneColorMap.has(lane)) {
      laneColorMap.set(lane, LANE_PALETTE[lane % LANE_PALETTE.length]);
    }
    return laneColorMap.get(lane);
  };
  const rows = commits.map((commit, rowIndex) => {
    let lane = activeBranches.indexOf(commit.hash);
    if (lane === -1) {
      const freeIdx = activeBranches.indexOf(null);
      if (freeIdx !== -1) {
        lane = freeIdx;
        activeBranches[lane] = commit.hash;
      } else {
        lane = activeBranches.length;
        activeBranches.push(commit.hash);
      }
    }
    const color = getLaneColor(lane);
    const snapshotLanes = [...activeBranches];
    for (let i = 0; i < activeBranches.length; i++) {
      if (i !== lane && activeBranches[i] === commit.hash) {
        activeBranches[i] = null;
      }
    }
    const [firstParent, ...otherParents] = commit.parents;
    if (firstParent && hashToRow.has(firstParent)) {
      activeBranches[lane] = firstParent;
    } else {
      activeBranches[lane] = null;
    }
    const parentTargets = [];
    if (firstParent && hashToRow.has(firstParent)) {
      parentTargets.push({ parentHash: firstParent, lane, color });
    }
    otherParents.forEach((parentHash) => {
      if (!hashToRow.has(parentHash)) return;
      let pLane = activeBranches.indexOf(parentHash);
      if (pLane === -1) {
        const freeIdx = activeBranches.indexOf(null);
        if (freeIdx !== -1) {
          pLane = freeIdx;
          activeBranches[pLane] = parentHash;
        } else {
          pLane = activeBranches.length;
          activeBranches.push(parentHash);
        }
      }
      parentTargets.push({
        parentHash,
        lane: pLane,
        color: getLaneColor(pLane)
      });
    });
    while (activeBranches.length > 1 && activeBranches[activeBranches.length - 1] === null) {
      activeBranches.pop();
    }
    maxLanes = Math.max(maxLanes, snapshotLanes.length, activeBranches.length);
    return {
      commit,
      rowIndex,
      lane,
      color,
      activeLanes: snapshotLanes,
      edgesToParents: parentTargets.map((pt) => ({
        fromRow: rowIndex,
        fromLane: lane,
        toRow: hashToRow.get(pt.parentHash),
        toLane: pt.lane,
        color: pt.color
      }))
    };
  });
  return { rows, maxLanes };
}

// src/components/pycharm/GitLogTab.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var ROW_HEIGHT = 34;
var LANE_WIDTH = 16;
var GRAPH_LEFT_PAD = 12;
var GitLogTab = ({
  repo,
  selectedCommitHash,
  onSelectCommit,
  onSelectCommitFile,
  onCheckoutBranch,
  onCreateBranch,
  onDeleteBranch,
  onMergeBranch,
  onRebaseOntoBranch,
  onCherryPick,
  onOpenInteractiveRebase,
  onResetBranch,
  onRevertCommit,
  onCreateTag,
  onEditCommitMessage,
  onOpenPushModal,
  onLoadCommitDetails,
  onOpenSourceFile,
  onNotify,
  persistKey
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `gitlog::${repo.id}`;
  const layoutKey = "gitlog::layoutWidth";
  const savedUi = (0, import_react8.useMemo)(() => getGitLogUiState(effectivePersistKey), []);
  const containerRef = (0, import_react8.useRef)(null);
  const [containerWidth, setContainerWidth] = (0, import_react8.useState)(
    () => getCachedLayoutWidth(layoutKey)
  );
  (0, import_react8.useLayoutEffect)(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    if (el.clientWidth > 0) {
      setContainerWidth(el.clientWidth);
      setCachedLayoutWidth(layoutKey, el.clientWidth);
    }
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (w > 0) {
          setContainerWidth(w);
          setCachedLayoutWidth(layoutKey, w);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const isNarrow = containerWidth > 0 && containerWidth < 780;
  const [narrowSidePanel, setNarrowSidePanel] = (0, import_react8.useState)(
    () => savedUi?.narrowSidePanel ?? "none"
  );
  const [branchSearch, setBranchSearch] = (0, import_react8.useState)(() => savedUi?.branchSearch ?? "");
  const [textFilter, setTextFilter] = (0, import_react8.useState)(() => savedUi?.textFilter ?? "");
  const [branchFilter, setBranchFilter] = (0, import_react8.useState)(() => savedUi?.branchFilter ?? "ALL");
  const [userFilter, setUserFilter] = (0, import_react8.useState)(() => savedUi?.userFilter ?? "ALL");
  const [localExpanded, setLocalExpanded] = (0, import_react8.useState)(() => savedUi?.localExpanded ?? true);
  const [remoteExpanded, setRemoteExpanded] = (0, import_react8.useState)(() => savedUi?.remoteExpanded ?? true);
  const [tagsExpanded, setTagsExpanded] = (0, import_react8.useState)(() => savedUi?.tagsExpanded ?? true);
  const [newBranchPrompt, setNewBranchPrompt] = (0, import_react8.useState)({ open: false, name: "" });
  const [newTagPrompt, setNewTagPrompt] = (0, import_react8.useState)({ open: false, hash: "", name: "" });
  const [resetMenuOpen, setResetMenuOpen] = (0, import_react8.useState)(false);
  const [copiedHash, setCopiedHash] = (0, import_react8.useState)(null);
  const [showBranchesPane, setShowBranchesPane] = (0, import_react8.useState)(() => savedUi?.showBranchesPane ?? true);
  const [showInspectorPane, setShowInspectorPane] = (0, import_react8.useState)(
    () => savedUi?.showInspectorPane ?? true
  );
  const [deleteBranchTarget, setDeleteBranchTarget] = (0, import_react8.useState)(null);
  const [editingCommit, setEditingCommit] = (0, import_react8.useState)(null);
  (0, import_react8.useEffect)(() => {
    setGitLogUiState(effectivePersistKey, {
      narrowSidePanel,
      branchSearch,
      textFilter,
      branchFilter,
      userFilter,
      localExpanded,
      remoteExpanded,
      tagsExpanded,
      showBranchesPane,
      showInspectorPane
    });
  }, [
    effectivePersistKey,
    narrowSidePanel,
    branchSearch,
    textFilter,
    branchFilter,
    userFilter,
    localExpanded,
    remoteExpanded,
    tagsExpanded,
    showBranchesPane,
    showInspectorPane
  ]);
  const branchesVisible = isNarrow ? narrowSidePanel === "branches" : showBranchesPane;
  const inspectorVisible = isNarrow ? narrowSidePanel === "inspector" : showInspectorPane;
  const localBranches = repo.branches.filter(
    (b) => b.kind === "local" && b.name.toLowerCase().includes(branchSearch.toLowerCase())
  );
  const remoteBranches = repo.branches.filter(
    (b) => b.kind === "remote" && b.name.toLowerCase().includes(branchSearch.toLowerCase())
  );
  const filteredTags = repo.tags.filter(
    (t) => t.name.toLowerCase().includes(branchSearch.toLowerCase())
  );
  const authors = (0, import_react8.useMemo)(
    () => Array.from(new Set(repo.commits.map((c) => c.author))),
    [repo.commits]
  );
  const branchReachableHashes = (0, import_react8.useMemo)(() => {
    if (branchFilter === "ALL") return null;
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const branch = repo.branches.find((b) => b.name === branchFilter);
    const tipCommit = branch ? repo.commits.find(
      (c) => branch.commitHash && c.hash.startsWith(branch.commitHash) || c.refs.some((r) => r.name === branchFilter)
    ) : repo.commits.find((c) => c.refs.some((r) => r.name === branchFilter));
    const reachable = /* @__PURE__ */ new Set();
    if (!tipCommit) return reachable;
    const queue = [tipCommit.hash];
    while (queue.length > 0) {
      const h = queue.shift();
      if (reachable.has(h)) continue;
      reachable.add(h);
      const node = byHash.get(h);
      if (node) {
        for (const p of node.parents) {
          if (!reachable.has(p) && byHash.has(p)) {
            queue.push(p);
          }
        }
      }
    }
    return reachable;
  }, [repo.commits, repo.branches, branchFilter]);
  const filteredCommits = (0, import_react8.useMemo)(() => {
    return repo.commits.filter((c) => {
      if (userFilter !== "ALL" && c.author !== userFilter) return false;
      if (branchReachableHashes !== null && !branchReachableHashes.has(c.hash)) {
        return false;
      }
      if (textFilter.trim()) {
        const q = textFilter.toLowerCase();
        return c.subject.toLowerCase().includes(q) || c.shortHash.toLowerCase().includes(q) || c.author.toLowerCase().includes(q);
      }
      return true;
    });
  }, [repo.commits, userFilter, branchReachableHashes, textFilter]);
  const dag = (0, import_react8.useMemo)(() => computeDagLayout(filteredCommits), [filteredCommits]);
  const svgWidth = Math.max(52, dag.maxLanes * LANE_WIDTH + GRAPH_LEFT_PAD * 2);
  const svgHeight = Math.max(ROW_HEIGHT, dag.rows.length * ROW_HEIGHT);
  const selectedCommit = repo.commits.find((c) => c.hash === selectedCommitHash) ?? repo.commits[0] ?? null;
  const canRebaseFromCommit = (target) => {
    if (!target) return false;
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const headCommit = repo.commits.find((c) => c.refs.some((r) => r.kind === "head")) ?? repo.commits[0];
    if (!headCommit || headCommit.hash === target.hash) return false;
    const visited = /* @__PURE__ */ new Set();
    const queue = [headCommit.hash];
    while (queue.length > 0) {
      const h = queue.shift();
      if (visited.has(h)) continue;
      visited.add(h);
      if (h === target.hash) return true;
      const node = byHash.get(h);
      if (node) {
        for (const p of node.parents) {
          if (!visited.has(p) && byHash.has(p)) queue.push(p);
        }
      }
    }
    return false;
  };
  const canInteractiveRebase = (0, import_react8.useMemo)(
    () => canRebaseFromCommit(selectedCommit),
    [repo.commits, selectedCommit]
  );
  const handleCopyHash = (hash, label) => {
    void copyTextToClipboard(hash).then((ok) => {
      if (ok) {
        setCopiedHash(hash);
        onNotify?.(`\u5DF2\u590D\u5236 ${label ?? hash.slice(0, 8)}`);
        setTimeout(() => setCopiedHash((prev) => prev === hash ? null : prev), 1500);
      }
    });
  };
  const renderBranchRow = (branch) => {
    const isCurrent = branch.kind === "local" && branch.name === repo.currentBranch;
    const localTrackingName = branch.kind === "remote" ? branch.remoteName && branch.name.startsWith(`${branch.remoteName}/`) ? branch.name.slice(branch.remoteName.length + 1) : branch.name.replace(/^[^/]+\//, "") : branch.name;
    const handleBranchContextMenu = (e) => {
      const isFiltered = branchFilter === branch.name;
      const items = [];
      if (branch.kind === "local" && !isCurrent) {
        items.push({
          id: "checkout-local",
          label: `\u68C0\u51FA\u5206\u652F ${branch.name}`,
          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitBranch, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
          onSelect: () => onCheckoutBranch(branch.name)
        });
      }
      if (branch.kind === "remote") {
        items.push({
          id: "checkout-remote",
          label: `\u68C0\u51FA\u4E3A\u672C\u5730\u8DDF\u8E2A\u5206\u652F ${localTrackingName}`,
          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitBranch, { className: "w-3.5 h-3.5 text-[#9876AA]" }),
          onSelect: () => onCheckoutBranch(localTrackingName, branch.name)
        });
      }
      if (branch.kind === "local" && isCurrent) {
        items.push({
          id: "push-current",
          label: "\u63A8\u9001\u5F53\u524D\u5206\u652F (Push)...",
          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Upload, { className: "w-3.5 h-3.5 text-[#57965C]" }),
          onSelect: onOpenPushModal
        });
      }
      items.push({
        id: "filter-branch",
        label: isFiltered ? "\u6E05\u9664\u5206\u652F\u63D0\u4EA4\u7B5B\u9009" : "\u6309\u6B64\u5206\u652F\u7B5B\u9009\u63D0\u4EA4",
        icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Funnel, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
        dividerBefore: items.length > 0,
        onSelect: () => setBranchFilter(isFiltered ? "ALL" : branch.name)
      });
      if (!isCurrent) {
        items.push(
          {
            id: "merge-branch",
            label: `\u5408\u5E76\u5230 ${repo.currentBranch} (Merge)`,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitMerge, { className: "w-3.5 h-3.5 text-[#57965C]" }),
            dividerBefore: true,
            onSelect: () => onMergeBranch(branch.name)
          },
          {
            id: "rebase-branch",
            label: `\u5C06 ${repo.currentBranch} \u53D8\u57FA\u5230\u6B64\u5206\u652F (Rebase)`,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Layers, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
            onSelect: () => onRebaseOntoBranch(branch.name)
          }
        );
      }
      if (branch.kind === "local" && !isCurrent) {
        items.push({
          id: "delete-branch",
          label: "\u5220\u9664\u672C\u5730\u5206\u652F...",
          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Trash2, { className: "w-3.5 h-3.5 text-[#F75464]" }),
          danger: true,
          dividerBefore: true,
          onSelect: () => setDeleteBranchTarget(branch.name)
        });
      }
      items.push({
        id: "copy-branch",
        label: "\u590D\u5236\u5206\u652F\u540D",
        icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
        dividerBefore: true,
        onSelect: () => {
          void copyTextToClipboard(branch.name).then((ok) => {
            if (ok) onNotify?.(`\u5DF2\u590D\u5236\u5206\u652F\u540D\uFF1A${branch.name}`);
          });
        }
      });
      openContextMenu(e, items, branch.name);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "div",
      {
        onContextMenu: handleBranchContextMenu,
        className: `group px-2.5 py-1 flex items-center justify-between gap-1.5 text-xs rounded mx-1 ${isCurrent ? "bg-[#2E436E] text-white" : "text-[#DFE1E5] hover:bg-[#2F3136]"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => {
                setBranchFilter(branchFilter === branch.name ? "ALL" : branch.name);
              },
              className: "flex items-center gap-1.5 min-w-0 flex-1 text-left cursor-pointer",
              title: branch.name,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  GitBranch,
                  {
                    className: `w-3.5 h-3.5 shrink-0 ${isCurrent ? "text-white" : branch.kind === "remote" ? "text-[#9876AA]" : "text-[#548AF7]"}`
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-mono text-[11px] truncate", children: branch.name }),
                isCurrent && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[10px] text-[#9DC0FA] shrink-0", children: "HEAD" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "div",
            {
              className: `${isNarrow ? "opacity-100" : "opacity-0 group-hover:opacity-100"} flex items-center gap-0.5 shrink-0 transition-opacity`,
              children: [
                branch.kind === "local" && isCurrent && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: onOpenPushModal,
                    title: "\u63A8\u9001\u5F53\u524D\u5206\u652F\u5230 Remote (\u53EF\u9009\u65B0\u5EFA\u8FDC\u7A0B\u5206\u652F)",
                    className: "px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer",
                    children: "Push..."
                  }
                ),
                branch.kind === "local" && !isCurrent && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => onCheckoutBranch(branch.name),
                      title: "Checkout",
                      className: "px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer",
                      children: "\u68C0\u51FA"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => onMergeBranch(branch.name),
                      title: `Merge '${branch.name}' into '${repo.currentBranch}'`,
                      className: "p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer",
                      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitMerge, { className: "w-3 h-3" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => onRebaseOntoBranch(branch.name),
                      title: `Rebase '${repo.currentBranch}' onto '${branch.name}'`,
                      className: "p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-[#E0A545] cursor-pointer",
                      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Layers, { className: "w-3 h-3" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setDeleteBranchTarget(branch.name),
                      title: "\u5220\u9664\u5206\u652F",
                      className: "p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-[#F75464] cursor-pointer",
                      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Trash2, { className: "w-3 h-3" })
                    }
                  )
                ] }),
                branch.kind === "remote" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      const localName = branch.remoteName && branch.name.startsWith(`${branch.remoteName}/`) ? branch.name.slice(branch.remoteName.length + 1) : branch.name.replace(/^[^/]+\//, "");
                      onCheckoutBranch(localName, branch.name);
                    },
                    title: "\u68C0\u51FA\u4E3A\u672C\u5730\u8DDF\u8E2A\u5206\u652F",
                    className: "px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer",
                    children: "\u8DDF\u8E2A"
                  }
                )
              ]
            }
          )
        ]
      },
      `${branch.kind}-${branch.name}`
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "div",
    {
      ref: containerRef,
      className: "relative flex-1 flex min-h-0 bg-[#1E1F22] divide-x divide-[#393B40] overflow-hidden",
      children: [
        branchesVisible && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "div",
          {
            className: isNarrow ? "absolute inset-0 z-20 bg-[#2B2D30] flex flex-col min-h-0" : "w-52 lg:w-60 bg-[#2B2D30] flex flex-col min-h-0 shrink-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "p-2 border-b border-[#393B40] flex items-center gap-1.5", children: [
                isNarrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setNarrowSidePanel("none"),
                    title: "\u8FD4\u56DE\u63D0\u4EA4\u56FE",
                    className: "h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] flex items-center gap-1 text-[11px] text-[#DFE1E5] cursor-pointer shrink-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(X, { className: "w-3 h-3" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "\u5173\u95ED" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative flex-1 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Search, { className: "w-3 h-3 text-[#868A91] absolute left-2 top-1/2 -translate-y-1/2" }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      value: branchSearch,
                      onChange: (e) => setBranchSearch(e.target.value),
                      placeholder: "\u641C\u7D22\u5206\u652F\u6216\u6807\u7B7E...",
                      className: "w-full h-6 pl-6 pr-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setNewBranchPrompt({
                      open: true,
                      fromHash: selectedCommit?.hash,
                      name: ""
                    }),
                    title: "\u65B0\u5EFA\u5206\u652F",
                    className: "h-6 w-6 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] flex items-center justify-center text-[#DFE1E5] cursor-pointer shrink-0",
                    children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Plus, { className: "w-3.5 h-3.5" })
                  }
                )
              ] }),
              newBranchPrompt.open && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "p-2 border-b border-[#393B40] bg-[#26282E] space-y-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[11px] text-[#9DA0A8]", children: newBranchPrompt.fromHash ? `\u4ECE\u63D0\u4EA4 ${newBranchPrompt.fromHash.slice(0, 7)} \u65B0\u5EFA\u5206\u652F` : "\u4ECE\u5F53\u524D HEAD \u65B0\u5EFA\u5206\u652F" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    value: newBranchPrompt.name,
                    onChange: (e) => setNewBranchPrompt((p) => ({ ...p, name: e.target.value })),
                    placeholder: "\u5982 feat/new-feature",
                    autoFocus: true,
                    className: "w-full h-6 px-2 rounded bg-[#1E1F22] border border-[#3574F0] text-[11px] font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-end gap-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setNewBranchPrompt({ open: false, name: "" }),
                      className: "px-2 py-0.5 rounded bg-[#1E1F22] text-[11px] text-[#9DA0A8] cursor-pointer",
                      children: "\u53D6\u6D88"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (newBranchPrompt.name.trim()) {
                          onCreateBranch(newBranchPrompt.name.trim(), newBranchPrompt.fromHash);
                        }
                        setNewBranchPrompt({ open: false, name: "" });
                      },
                      className: "px-2 py-0.5 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer",
                      children: "\u521B\u5EFA"
                    }
                  )
                ] })
              ] }),
              deleteBranchTarget && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "p-2 border-b border-[#393B40] bg-[#48272B]/60 space-y-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-[11px] text-[#DFE1E5] truncate", children: [
                  "\u5220\u9664\u5206\u652F ",
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-mono text-[#F75464]", children: deleteBranchTarget })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-end gap-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setDeleteBranchTarget(null),
                      className: "px-2 py-0.5 rounded bg-[#1E1F22] text-[10px] text-[#9DA0A8] cursor-pointer",
                      children: "\u53D6\u6D88"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        onDeleteBranch(deleteBranchTarget, false);
                        setDeleteBranchTarget(null);
                      },
                      className: "px-2 py-0.5 rounded bg-[#3574F0] text-[10px] text-white cursor-pointer",
                      children: "\u5B89\u5168\u5220\u9664 (-d)"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        onDeleteBranch(deleteBranchTarget, true);
                        setDeleteBranchTarget(null);
                      },
                      className: "px-2 py-0.5 rounded bg-[#F75464] text-[10px] text-white cursor-pointer",
                      children: "\u5F3A\u5236 (-D)"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex-1 overflow-y-auto py-1.5 space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setLocalExpanded((e) => !e),
                      className: "w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer",
                      children: [
                        localExpanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronRight, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
                          "Local (",
                          localBranches.length,
                          ")"
                        ] })
                      ]
                    }
                  ),
                  localExpanded && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mt-0.5 space-y-0.5", children: localBranches.map(renderBranchRow) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setRemoteExpanded((e) => !e),
                      className: "w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer",
                      children: [
                        remoteExpanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronRight, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
                          "Remote (",
                          remoteBranches.length,
                          ")"
                        ] })
                      ]
                    }
                  ),
                  remoteExpanded && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mt-0.5 space-y-0.5", children: remoteBranches.map(renderBranchRow) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setTagsExpanded((e) => !e),
                      className: "w-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold text-[#9DA0A8] hover:text-white cursor-pointer",
                      children: [
                        tagsExpanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronRight, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
                          "Tags (",
                          filteredTags.length,
                          ")"
                        ] })
                      ]
                    }
                  ),
                  tagsExpanded && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mt-0.5 space-y-0.5", children: filteredTags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => onSelectCommit(tag.commitHash),
                      onContextMenu: (e) => {
                        openContextMenu(
                          e,
                          [
                            {
                              id: "jump-tag",
                              label: "\u5B9A\u4F4D\u5230\u5BF9\u5E94\u63D0\u4EA4",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitCommitHorizontal, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                              onSelect: () => onSelectCommit(tag.commitHash)
                            },
                            {
                              id: "copy-tag",
                              label: "\u590D\u5236\u6807\u7B7E\u540D",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              dividerBefore: true,
                              onSelect: () => {
                                void copyTextToClipboard(tag.name).then((ok) => {
                                  if (ok) onNotify?.(`\u5DF2\u590D\u5236\u6807\u7B7E\uFF1A${tag.name}`);
                                });
                              }
                            }
                          ],
                          tag.name
                        );
                      },
                      className: "w-full px-3 py-1 flex items-center gap-1.5 text-left text-[11px] font-mono text-[#E0A545] hover:bg-[#2F3136] rounded cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Tag, { className: "w-3 h-3 shrink-0" }),
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "truncate", children: tag.name })
                      ]
                    },
                    tag.name
                  )) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex-1 flex flex-col min-w-0 min-h-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5 sm:gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    if (isNarrow) {
                      setNarrowSidePanel((p) => p === "branches" ? "none" : "branches");
                    } else {
                      setShowBranchesPane((v) => !v);
                    }
                  },
                  title: "\u663E\u9690\u5206\u652F\u4E0E\u6807\u7B7E\u6811",
                  className: `h-6 px-2 rounded border text-[11px] cursor-pointer whitespace-nowrap ${branchesVisible ? "bg-[#2E436E] border-[#3574F0] text-white" : "bg-[#1E1F22] border-[#393B40] text-[#9DA0A8]"}`,
                  children: "\u5206\u652F\u6811"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Search, { className: "w-3 h-3 text-[#868A91] absolute left-2 top-1/2 -translate-y-1/2" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    value: textFilter,
                    onChange: (e) => setTextFilter(e.target.value),
                    placeholder: "Text or Hash...",
                    className: "h-6 pl-6 pr-2 w-32 sm:w-40 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "select",
                {
                  value: branchFilter,
                  onChange: (e) => setBranchFilter(e.target.value),
                  className: "h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ALL", children: "Branch: \u5168\u90E8" }),
                    repo.branches.map((b) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: b.name, children: b.kind === "remote" ? `Remote: ${b.name}` : `Branch: ${b.name}` }, `${b.kind}-${b.name}`))
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "select",
                {
                  value: userFilter,
                  onChange: (e) => setUserFilter(e.target.value),
                  className: "h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ALL", children: "User: \u5168\u90E8" }),
                    authors.map((a) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("option", { value: a, children: [
                      "User: ",
                      a
                    ] }, a))
                  ]
                }
              )
            ] }),
            selectedCommit && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setEditingCommit({
                    hash: selectedCommit.hash,
                    subject: selectedCommit.subject,
                    body: selectedCommit.body ?? ""
                  }),
                  title: "\u4EC5\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F (HEAD \u4F7F\u7528 commit --amend --only\uFF0C\u5386\u53F2\u63D0\u4EA4\u4F7F\u7528 Reword)",
                  className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pencil, { className: "w-3 h-3 text-[#548AF7]" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "\u4FEE\u6539\u4FE1\u606F" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => onCherryPick(selectedCommit),
                  title: "Cherry-Pick \u6B64\u63D0\u4EA4\u5230\u5F53\u524D\u5206\u652F",
                  className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitCommitHorizontal, { className: "w-3 h-3 text-[#57965C]" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Cherry-Pick" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  disabled: !canInteractiveRebase,
                  onClick: () => onOpenInteractiveRebase(selectedCommit),
                  title: canInteractiveRebase ? "\u4ECE\u8BE5\u63D0\u4EA4\u4E4B\u540E\u5F00\u59CB Interactive Rebase (git rebase -i)" : "\u8BF7\u9009\u62E9\u975E\u6700\u65B0\u63D0\u4EA4\u4F5C\u4E3A\u53D8\u57FA\u57FA\u7EBF (Base)",
                  className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] disabled:opacity-40 text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Layers, { className: "w-3 h-3 text-[#E0A545]" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Interactive Rebase" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setResetMenuOpen((o) => !o),
                    className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RotateCcw, { className: "w-3 h-3 text-[#F75464]" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Reset" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "w-3 h-3 text-[#868A91]" })
                    ]
                  }
                ),
                resetMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "div",
                  {
                    className: `absolute top-7 w-44 bg-[#2B2D30] border border-[#393B40] rounded shadow-xl py-1 z-30 text-[11px] ${isNarrow ? "left-0" : "right-0"}`,
                    children: [
                      { mode: "soft", label: "Soft (\u4FDD\u7559\u6682\u5B58\u533A\u4E0E\u5DE5\u4F5C\u533A)" },
                      { mode: "mixed", label: "Mixed (\u4FDD\u7559\u5DE5\u4F5C\u533A\u4FEE\u6539)" },
                      { mode: "hard", label: "Hard (\u4E22\u5F03\u5168\u90E8\u672C\u5730\u4FEE\u6539)" }
                    ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          onResetBranch(selectedCommit, item.mode);
                          setResetMenuOpen(false);
                        },
                        className: "w-full px-3 py-1.5 text-left text-[#DFE1E5] hover:bg-[#2E436E] cursor-pointer",
                        children: item.label
                      },
                      item.mode
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => onRevertCommit(selectedCommit),
                  className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap",
                  children: "Revert"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setNewTagPrompt({
                    open: true,
                    hash: selectedCommit.hash,
                    name: ""
                  }),
                  className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Tag, { className: "w-3 h-3 text-[#E0A545]" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Tag" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    if (isNarrow) {
                      setNarrowSidePanel((p) => p === "inspector" ? "none" : "inspector");
                    } else {
                      setShowInspectorPane((v) => !v);
                    }
                  },
                  title: "\u663E\u9690\u63D0\u4EA4\u8BE6\u60C5\u4E0E\u6587\u4EF6\u5217\u8868",
                  className: `h-6 px-2 rounded border text-[11px] cursor-pointer whitespace-nowrap ${inspectorVisible ? "bg-[#2E436E] border-[#3574F0] text-white" : "bg-[#1E1F22] border-[#393B40] text-[#9DA0A8]"}`,
                  children: "\u8BE6\u60C5"
                }
              )
            ] })
          ] }),
          newTagPrompt.open && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex items-center gap-2 text-xs", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-[#9DA0A8]", children: [
              "\u5728 ",
              newTagPrompt.hash.slice(0, 7),
              " \u521B\u5EFA\u6807\u7B7E:"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                value: newTagPrompt.name,
                onChange: (e) => setNewTagPrompt((p) => ({ ...p, name: e.target.value })),
                placeholder: "\u5982 v1.0.0",
                autoFocus: true,
                className: "h-6 px-2 w-36 rounded bg-[#1E1F22] border border-[#3574F0] text-xs font-mono text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (newTagPrompt.name.trim()) {
                    onCreateTag(newTagPrompt.hash, newTagPrompt.name.trim());
                  }
                  setNewTagPrompt({ open: false, hash: "", name: "" });
                },
                className: "h-6 px-2.5 rounded bg-[#3574F0] text-white text-[11px] cursor-pointer",
                children: "\u786E\u5B9A"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setNewTagPrompt({ open: false, hash: "", name: "" }),
                className: "h-6 px-2 rounded bg-[#1E1F22] text-[#9DA0A8] text-[11px] cursor-pointer",
                children: "\u53D6\u6D88"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex-1 overflow-auto relative", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `relative ${isNarrow ? "min-w-full" : "min-w-[600px]"}`, style: { height: svgHeight }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
              "svg",
              {
                width: svgWidth,
                height: svgHeight,
                className: "absolute left-0 top-0 pointer-events-none z-10",
                children: [
                  dag.rows.map(
                    (row) => row.edgesToParents.map((edge, eIdx) => {
                      const x1 = GRAPH_LEFT_PAD + edge.fromLane * LANE_WIDTH;
                      const y1 = edge.fromRow * ROW_HEIGHT + ROW_HEIGHT / 2;
                      const x2 = GRAPH_LEFT_PAD + edge.toLane * LANE_WIDTH;
                      const y2 = edge.toRow * ROW_HEIGHT + ROW_HEIGHT / 2;
                      const midY = (y1 + y2) / 2;
                      const d = x1 === x2 ? `M ${x1} ${y1} L ${x2} ${y2}` : `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
                      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "path",
                        {
                          d,
                          fill: "none",
                          stroke: edge.color,
                          strokeWidth: 1.75,
                          strokeOpacity: 0.9
                        },
                        `${row.commit.hash}-${eIdx}`
                      );
                    })
                  ),
                  dag.rows.map((row) => {
                    const cx = GRAPH_LEFT_PAD + row.lane * LANE_WIDTH;
                    const cy = row.rowIndex * ROW_HEIGHT + ROW_HEIGHT / 2;
                    const isSelected = selectedCommit?.hash === row.commit.hash;
                    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "circle",
                      {
                        cx,
                        cy,
                        r: isSelected ? 5 : 3.8,
                        fill: row.color,
                        stroke: "#1E1F22",
                        strokeWidth: 1.5
                      }
                    ) }, `node-${row.commit.hash}`);
                  })
                ]
              }
            ),
            dag.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "h-full flex items-center justify-center text-xs text-[#6F737A]", children: repo.commits.length === 0 ? "\u5F53\u524D\u4ED3\u5E93\u5C1A\u672A\u4EA7\u751F\u4EFB\u4F55\u63D0\u4EA4\u8BB0\u5F55" : "\u6CA1\u6709\u5339\u914D\u7B5B\u9009\u6761\u4EF6\u7684\u63D0\u4EA4\u8BB0\u5F55" }) : dag.rows.map((row) => {
              const c = row.commit;
              const isSelected = selectedCommit?.hash === c.hash;
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "div",
                {
                  onClick: () => {
                    onSelectCommit(c.hash);
                    if (c.files.length === 0) {
                      onLoadCommitDetails?.(c);
                    }
                  },
                  onContextMenu: (e) => {
                    onSelectCommit(c.hash);
                    if (c.files.length === 0) {
                      onLoadCommitDetails?.(c);
                    }
                    const rebaseAllowed = canRebaseFromCommit(c);
                    openContextMenu(
                      e,
                      [
                        {
                          id: "inspect-commit",
                          label: "\u67E5\u770B\u63D0\u4EA4\u8BE6\u60C5\u4E0E\u6587\u4EF6",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileDiff, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                          onSelect: () => {
                            if (isNarrow) {
                              setNarrowSidePanel("inspector");
                            } else {
                              setShowInspectorPane(true);
                            }
                          }
                        },
                        {
                          id: "reword-commit",
                          label: "\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F (Reword)",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pencil, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                          dividerBefore: true,
                          onSelect: () => {
                            setEditingCommit({
                              hash: c.hash,
                              subject: c.subject,
                              body: c.body ?? ""
                            });
                            if (isNarrow) {
                              setNarrowSidePanel("inspector");
                            } else {
                              setShowInspectorPane(true);
                            }
                          }
                        },
                        {
                          id: "cherry-pick",
                          label: "Cherry-Pick \u5230\u5F53\u524D\u5206\u652F",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitCommitHorizontal, { className: "w-3.5 h-3.5 text-[#57965C]" }),
                          onSelect: () => onCherryPick(c)
                        },
                        {
                          id: "interactive-rebase",
                          label: "\u4ECE\u6B64\u63D0\u4EA4\u5F00\u59CB Interactive Rebase",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Layers, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                          disabled: !rebaseAllowed,
                          onSelect: () => onOpenInteractiveRebase(c)
                        },
                        {
                          id: "branch-from-commit",
                          label: "\u4ECE\u6B64\u63D0\u4EA4\u65B0\u5EFA\u5206\u652F...",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitBranch, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                          dividerBefore: true,
                          onSelect: () => {
                            if (isNarrow) {
                              setNarrowSidePanel("branches");
                            } else {
                              setShowBranchesPane(true);
                            }
                            setNewBranchPrompt({
                              open: true,
                              fromHash: c.hash,
                              name: ""
                            });
                          }
                        },
                        {
                          id: "tag-commit",
                          label: "\u5728\u6B64\u63D0\u4EA4\u521B\u5EFA\u6807\u7B7E (Tag)...",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Tag, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                          onSelect: () => setNewTagPrompt({
                            open: true,
                            hash: c.hash,
                            name: ""
                          })
                        },
                        {
                          id: "reset-soft",
                          label: "Reset --soft (\u4FDD\u7559\u6682\u5B58\u4E0E\u5DE5\u4F5C\u533A)",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                          dividerBefore: true,
                          onSelect: () => onResetBranch(c, "soft")
                        },
                        {
                          id: "reset-mixed",
                          label: "Reset --mixed (\u4FDD\u7559\u5DE5\u4F5C\u533A)",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                          onSelect: () => onResetBranch(c, "mixed")
                        },
                        {
                          id: "reset-hard",
                          label: "Reset --hard (\u4E22\u5F03\u672C\u5730\u4FEE\u6539)",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#F75464]" }),
                          danger: true,
                          onSelect: () => onResetBranch(c, "hard")
                        },
                        {
                          id: "revert-commit",
                          label: "Revert \u64A4\u9500\u6B64\u63D0\u4EA4",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                          onSelect: () => onRevertCommit(c)
                        },
                        {
                          id: "copy-full-hash",
                          label: "\u590D\u5236\u5B8C\u6574 Revision Hash",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                          dividerBefore: true,
                          onSelect: () => handleCopyHash(c.hash, c.shortHash)
                        },
                        {
                          id: "copy-short-hash",
                          label: `\u590D\u5236\u77ED Hash (${c.shortHash})`,
                          icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                          onSelect: () => handleCopyHash(c.shortHash, c.shortHash)
                        }
                      ],
                      `${c.shortHash} \xB7 ${c.subject}`
                    );
                  },
                  style: { height: ROW_HEIGHT, paddingLeft: svgWidth + 4 },
                  className: `pr-3 flex items-center justify-between gap-2 text-xs border-b border-[#26282E] cursor-pointer transition-colors ${isSelected ? "bg-[#2E436E] text-white" : "hover:bg-[#26282E] text-[#DFE1E5]"}`,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                      c.refs.map((ref) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "span",
                        {
                          className: `px-1.5 py-0.5 rounded-[3px] text-[10px] font-mono leading-none whitespace-nowrap shrink-0 border ${ref.kind === "head" ? "bg-[#3574F0]/25 border-[#3574F0] text-[#9DC0FA]" : ref.kind === "remote" ? "bg-[#9876AA]/20 border-[#9876AA]/50 text-[#C6A8D6]" : ref.kind === "tag" ? "bg-[#E0A545]/15 border-[#E0A545]/50 text-[#E0A545]" : "bg-[#57965C]/20 border-[#57965C]/50 text-[#86C78B]"}`,
                          children: ref.kind === "head" ? `HEAD \u2192 ${ref.name}` : ref.name
                        },
                        `${ref.kind}-${ref.name}`
                      )),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "truncate font-medium", children: c.subject })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-2 sm:gap-4 text-[11px] shrink-0 text-[#9DA0A8]", children: [
                      !isNarrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-16 truncate", children: c.author }),
                      !isNarrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-28 font-mono tabular-nums text-right", children: c.timestamp }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-14 font-mono tabular-nums text-right text-[#6F737A]", children: c.shortHash }),
                      isNarrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: (e) => {
                            e.stopPropagation();
                            onSelectCommit(c.hash);
                            if (c.files.length === 0) {
                              onLoadCommitDetails?.(c);
                            }
                            setNarrowSidePanel("inspector");
                          },
                          className: "px-1.5 py-0.5 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[10px] text-[#DFE1E5] hover:text-white cursor-pointer",
                          children: "\u8BE6\u60C5"
                        }
                      )
                    ] })
                  ]
                },
                c.hash
              );
            })
          ] }) })
        ] }),
        inspectorVisible && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "div",
          {
            className: isNarrow ? "absolute inset-0 z-20 bg-[#2B2D30] flex flex-col min-h-0" : "w-64 lg:w-80 bg-[#2B2D30] flex flex-col min-h-0 shrink-0",
            children: [
              isNarrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between shrink-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-xs font-semibold text-[#DFE1E5]", children: "\u63D0\u4EA4\u8BE6\u60C5\u4E0E\u53D8\u66F4\u6587\u4EF6" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setNarrowSidePanel("none"),
                    className: "h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] flex items-center gap-1 text-[11px] text-[#DFE1E5] cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(X, { className: "w-3 h-3" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "\u8FD4\u56DE\u63D0\u4EA4\u56FE" })
                    ]
                  }
                )
              ] }),
              selectedCommit ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "p-3 border-b border-[#393B40] space-y-2 shrink-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleCopyHash(selectedCommit.hash),
                        className: "font-mono text-[11px] text-[#548AF7] hover:underline flex items-center gap-1 cursor-pointer",
                        title: "\u590D\u5236\u5B8C\u6574 Revision Hash",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: selectedCommit.shortHash }),
                          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3 h-3" }),
                          copiedHash === selectedCommit.hash && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[#57965C] font-sans ml-1", children: "\u5DF2\u590D\u5236" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-[11px] font-mono tabular-nums text-[#868A91]", children: selectedCommit.timestamp })
                  ] }),
                  editingCommit && editingCommit.hash === selectedCommit.hash ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[11px] text-[#548AF7]", children: "\u4EC5\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F (\u4E0D\u52A8\u5DE5\u4F5C\u533A\u4E0E\u6587\u4EF6\u53D8\u52A8)" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "input",
                      {
                        type: "text",
                        value: editingCommit.subject,
                        onChange: (e) => setEditingCommit((p) => p ? { ...p, subject: e.target.value } : p),
                        placeholder: "\u63D0\u4EA4\u6807\u9898...",
                        className: "w-full h-7 px-2 rounded bg-[#1E1F22] border border-[#3574F0] text-xs text-[#DFE1E5] focus:outline-none"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "textarea",
                      {
                        value: editingCommit.body,
                        onChange: (e) => setEditingCommit((p) => p ? { ...p, body: e.target.value } : p),
                        placeholder: "\u63D0\u4EA4\u6B63\u6587\u63CF\u8FF0 (\u53EF\u9009)...",
                        rows: 2,
                        className: "w-full p-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#DFE1E5] focus:outline-none focus:border-[#3574F0] resize-none"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-end gap-1.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setEditingCommit(null),
                          className: "h-6 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-[11px] text-[#9DA0A8] cursor-pointer",
                          children: "\u53D6\u6D88"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "button",
                        {
                          type: "button",
                          disabled: !editingCommit.subject.trim(),
                          onClick: () => {
                            onEditCommitMessage(
                              selectedCommit,
                              editingCommit.subject.trim(),
                              editingCommit.body.trim() || void 0
                            );
                            setEditingCommit(null);
                          },
                          className: "h-6 px-2.5 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer",
                          children: "\u4FDD\u5B58\u4FE1\u606F"
                        }
                      )
                    ] })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-xs font-semibold text-[#DFE1E5] leading-snug", children: selectedCommit.subject }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setEditingCommit({
                            hash: selectedCommit.hash,
                            subject: selectedCommit.subject,
                            body: selectedCommit.body ?? ""
                          }),
                          title: "\u4EC5\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F",
                          className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] shrink-0 cursor-pointer",
                          children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pencil, { className: "w-3 h-3" })
                        }
                      )
                    ] }),
                    selectedCommit.body && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[11px] text-[#9DA0A8] leading-relaxed", children: selectedCommit.body })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "text-[11px] text-[#868A91] pt-1", children: [
                    selectedCommit.author,
                    " <",
                    selectedCommit.email,
                    ">"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] text-[11px] font-medium text-[#9DA0A8] shrink-0", children: [
                  "\u53D8\u66F4\u6587\u4EF6 (",
                  selectedCommit.files.length,
                  ") \xB7 \u70B9\u51FB\u67E5\u770B\u63D0\u4EA4 Diff"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex-1 overflow-y-auto divide-y divide-[#323438]", children: selectedCommit.files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "p-4 text-xs text-[#6F737A] text-center", children: "\u8BE5\u63D0\u4EA4\u65E0\u6587\u4EF6\u5217\u8868\u8BE6\u60C5" }) : selectedCommit.files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "div",
                  {
                    onClick: () => onSelectCommitFile(selectedCommit, f),
                    onContextMenu: (e) => {
                      openContextMenu(
                        e,
                        [
                          {
                            id: "commit-file-diff",
                            label: "\u67E5\u770B\u63D0\u4EA4 Diff",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileDiff, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                            onSelect: () => onSelectCommitFile(selectedCommit, f)
                          },
                          {
                            id: "commit-file-source-wt",
                            label: "\u67E5\u770B\u5DE5\u4F5C\u533A\u6E90\u6587\u4EF6 (DSH)",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileCode2, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                            disabled: f.type === "D",
                            onSelect: () => onOpenSourceFile?.(f.path)
                          },
                          {
                            id: "commit-file-source-rev",
                            label: `\u67E5\u770B\u63D0\u4EA4 ${selectedCommit.shortHash} \u5FEB\u7167\u6E90\u7801`,
                            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileCode2, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                            onSelect: () => onOpenSourceFile?.(f.path, {
                              ref: selectedCommit.hash,
                              forceModal: true
                            })
                          },
                          {
                            id: "commit-file-copy",
                            label: "\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                            dividerBefore: true,
                            onSelect: () => {
                              void copyTextToClipboard(f.path).then((ok) => {
                                if (ok) onNotify?.(`\u5DF2\u590D\u5236\u8DEF\u5F84\uFF1A${f.path}`);
                              });
                            }
                          }
                        ],
                        f.path
                      );
                    },
                    className: "group w-full px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#2F3136] text-xs cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                          "span",
                          {
                            className: `font-mono text-[11px] font-semibold w-4 shrink-0 ${f.type === "A" ? "text-[#57965C]" : f.type === "D" ? "text-[#F75464]" : "text-[#548AF7]"}`,
                            children: f.type
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "font-mono text-[11px] text-[#DFE1E5] truncate", children: f.path })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "text-[10px] font-mono tabular-nums text-[#868A91]", children: [
                          "+",
                          f.additions,
                          " -",
                          f.deletions
                        ] }),
                        onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                          "button",
                          {
                            type: "button",
                            onClick: (e) => {
                              e.stopPropagation();
                              onOpenSourceFile(
                                f.path,
                                f.type === "D" ? { ref: selectedCommit.hash, forceModal: true } : void 0
                              );
                            },
                            title: f.type === "D" ? `\u67E5\u770B\u63D0\u4EA4 ${selectedCommit.shortHash} \u5FEB\u7167\u6E90\u7801` : "\u67E5\u770B\u6E90\u6587\u4EF6",
                            className: "p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer",
                            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileCode2, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ]
                  },
                  f.path
                )) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex-1 flex items-center justify-center text-xs text-[#6F737A]", children: "\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5" })
            ]
          }
        )
      ]
    }
  );
};

// src/components/pycharm/InteractiveRebaseModal.tsx
var import_react9 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var ACTION_OPTIONS = [
  { value: "pick", label: "Pick", hint: "\u4FDD\u7559\u8BE5\u63D0\u4EA4" },
  { value: "reword", label: "Reword", hint: "\u4FDD\u7559\u5E76\u4FEE\u6539\u63D0\u4EA4\u6D88\u606F" },
  { value: "edit", label: "Edit", hint: "\u6682\u505C\u4EE5\u4FEE\u6539\u63D0\u4EA4\u5185\u5BB9" },
  { value: "squash", label: "Squash", hint: "\u538B\u7F29\u5408\u5E76\u5230\u4E0A\u4E00\u6761\u63D0\u4EA4\u5E76\u7F16\u8F91\u6D88\u606F" },
  { value: "fixup", label: "Fixup", hint: "\u538B\u7F29\u5408\u5E76\u5230\u4E0A\u4E00\u6761\u5E76\u4E22\u5F03\u6D88\u606F" },
  { value: "drop", label: "Drop", hint: "\u4E22\u5F03\u8BE5\u63D0\u4EA4" }
];
var InteractiveRebaseModal = ({
  isOpen,
  repoName,
  baseCommit,
  commitsToRebase,
  onClose,
  onExecuteRebase
}) => {
  const [items, setItems] = (0, import_react9.useState)(
    () => (
      // Rebase executes oldest -> newest, matching PyCharm & git rebase -i todo list
      [...commitsToRebase].reverse().map((c) => ({
        hash: c.hash,
        shortHash: c.shortHash,
        subject: c.subject,
        author: c.author,
        action: "pick",
        newMessage: c.subject
      }))
    )
  );
  (0, import_react9.useEffect)(() => {
    setItems(
      [...commitsToRebase].reverse().map((c) => ({
        hash: c.hash,
        shortHash: c.shortHash,
        subject: c.subject,
        author: c.author,
        action: "pick",
        newMessage: c.subject
      }))
    );
  }, [commitsToRebase]);
  if (!isOpen || !baseCommit) return null;
  const moveItem = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      next.splice(target, 0, removed);
      return next;
    });
  };
  const updateAction = (index, action) => {
    setItems(
      (prev) => prev.map((item, i) => i === index ? { ...item, action } : item)
    );
  };
  const updateMessage = (index, newMessage) => {
    setItems(
      (prev) => prev.map((item, i) => i === index ? { ...item, newMessage } : item)
    );
  };
  const resultingCount = items.filter(
    (i) => i.action !== "drop" && i.action !== "squash" && i.action !== "fixup"
  ).length;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "w-full max-w-3xl bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[85vh]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "px-4 py-3 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h2", { className: "text-sm font-semibold text-[#DFE1E5]", children: [
          "Rebase Commits \xB7 ",
          repoName
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "text-[11px] font-mono text-[#868A91] mt-0.5", children: [
          "git rebase -i ",
          baseCommit.shortHash,
          " (Onto: ",
          baseCommit.subject,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer",
          children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "flex-1 overflow-y-auto divide-y divide-[#323438] bg-[#1E1F22]", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "div",
      {
        className: `px-4 py-2.5 flex flex-col gap-2 transition-colors ${item.action === "drop" ? "opacity-45 bg-[#1E1F22]" : "hover:bg-[#26282E]"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center gap-2.5 min-w-0 flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "select",
                {
                  value: item.action,
                  onChange: (e) => updateAction(idx, e.target.value),
                  className: `h-7 px-2 rounded border text-xs font-mono focus:outline-none cursor-pointer ${item.action === "squash" || item.action === "fixup" ? "bg-[#2E436E] border-[#3574F0] text-white" : item.action === "drop" ? "bg-[#48272B] border-[#F75464]/50 text-[#F75464]" : item.action === "reword" ? "bg-[#3A311D] border-[#E0A545]/50 text-[#E0A545]" : "bg-[#2B2D30] border-[#393B40] text-[#DFE1E5]"}`,
                  children: ACTION_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "option",
                    {
                      value: opt.value,
                      disabled: idx === 0 && (opt.value === "squash" || opt.value === "fixup"),
                      className: "bg-[#2B2D30] text-[#DFE1E5]",
                      children: opt.label
                    },
                    opt.value
                  ))
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-mono text-[11px] text-[#868A91] shrink-0", children: item.shortHash }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-xs text-[#DFE1E5] truncate flex-1", children: item.subject }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[11px] text-[#6F737A] shrink-0", children: item.author })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  disabled: idx === 0,
                  onClick: () => moveItem(idx, -1),
                  title: "\u4E0A\u79FB\u63D0\u4EA4",
                  className: "p-1 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8] disabled:opacity-30 cursor-pointer",
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ArrowUp, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  disabled: idx === items.length - 1,
                  onClick: () => moveItem(idx, 1),
                  title: "\u4E0B\u79FB\u63D0\u4EA4",
                  className: "p-1 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8] disabled:opacity-30 cursor-pointer",
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] }),
          (item.action === "reword" || item.action === "squash") && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-24 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(GitCommitHorizontal, { className: "w-3.5 h-3.5 text-[#E0A545] shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                value: item.newMessage ?? "",
                onChange: (e) => updateMessage(idx, e.target.value),
                placeholder: "\u8F93\u5165\u4FEE\u6539\u6216\u5408\u5E76\u540E\u7684\u63D0\u4EA4\u6D88\u606F...",
                className: "flex-1 h-7 px-2.5 rounded bg-[#2B2D30] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
              }
            )
          ] })
        ]
      },
      item.hash
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "px-4 py-3 border-t border-[#393B40] bg-[#26282E] flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "text-xs text-[#868A91] tabular-nums", children: [
        "\u5171 ",
        items.length,
        " \u6761\u63D0\u4EA4 \xB7 \u53D8\u57FA\u540E\u5C06\u751F\u6210 ",
        resultingCount,
        " \u6761\u63D0\u4EA4"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#2B2D30] border border-[#393B40] text-xs text-[#DFE1E5] cursor-pointer",
            children: "\u53D6\u6D88"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "button",
          {
            type: "button",
            disabled: items.length === 0,
            onClick: () => onExecuteRebase(items),
            className: "h-8 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-45 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Play, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Start Rebasing" })
            ]
          }
        )
      ] })
    ] })
  ] }) });
};

// src/components/pycharm/PyCharmGitWorkbench.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var PyCharmGitWorkbench = ({
  repo,
  consoleLogs,
  onStageFiles,
  onRollbackFile,
  onRollbackHunk,
  onCreateChangelist,
  onMoveToChangelist,
  onCommit,
  onShelveChangelist,
  onUnshelve,
  onDeleteShelf,
  onSaveStash,
  onApplyStash,
  onDropStash,
  onResolveConflict,
  onCompleteMergeOrRebase,
  onAbortMergeOrRebase,
  onCheckoutBranch,
  onCreateBranch,
  onDeleteBranch,
  onMergeBranch,
  onRebaseOntoBranch,
  onCherryPick,
  onExecuteInteractiveRebase,
  onResetBranch,
  onRevertCommit,
  onCreateTag,
  onEditCommitMessage,
  onOpenPushModal,
  onLoadCommitDetails,
  onLoadCommitFileDiff,
  onLoadStashFiles,
  onLoadStashFileDiff,
  onLoadShelfFileDiff,
  onOpenSourceFile,
  onNotify,
  focusFileRequest,
  persistKey
}) => {
  const { openContextMenu } = useWorkbenchContextMenu();
  const effectivePersistKey = persistKey || `repo::${repo.id}`;
  const layoutKey = "workbench::layoutWidth";
  const savedUi = (0, import_react10.useMemo)(() => getRepoWorkbenchUiState(effectivePersistKey), []);
  const containerRef = (0, import_react10.useRef)(null);
  const [containerWidth, setContainerWidth] = (0, import_react10.useState)(
    () => getCachedLayoutWidth(layoutKey)
  );
  (0, import_react10.useLayoutEffect)(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    if (el.clientWidth > 0) {
      setContainerWidth(el.clientWidth);
      setCachedLayoutWidth(layoutKey, el.clientWidth);
    }
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (w > 0) {
          setContainerWidth(w);
          setCachedLayoutWidth(layoutKey, w);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const normalizeBottomTab = (raw) => {
    if (raw === "log" || raw === "stash" || raw === "console") return raw;
    if (raw === "shelf") return "stash";
    return "log";
  };
  const normalizeCompactSection = (raw) => {
    if (raw === "commit" || raw === "diff" || raw === "log" || raw === "stash" || raw === "console") {
      return raw;
    }
    if (raw === "shelf") return "stash";
    return "commit";
  };
  const isCompact = containerWidth > 0 && containerWidth < 960;
  const [compactSection, setCompactSection] = (0, import_react10.useState)(
    () => normalizeCompactSection(savedUi?.compactSection)
  );
  const [compactDiffReturnSection, setCompactDiffReturnSection] = (0, import_react10.useState)(
    () => normalizeCompactSection(savedUi?.compactDiffReturnSection)
  );
  const [bottomTab, setBottomTab] = (0, import_react10.useState)(
    () => normalizeBottomTab(savedUi?.bottomTab)
  );
  const [commitSidebarOpen, setCommitSidebarOpen] = (0, import_react10.useState)(
    () => savedUi?.commitSidebarOpen ?? true
  );
  const [expandedChangelists, setExpandedChangelists] = (0, import_react10.useState)(
    () => savedUi?.expandedChangelists ?? {
      "cl-default": true,
      "cl-hotfix": true,
      "cl-unversioned": true
    }
  );
  const [groupByDirectory, setGroupByDirectory] = (0, import_react10.useState)(() => {
    if (typeof savedUi?.groupByDirectory === "boolean") return savedUi.groupByDirectory;
    try {
      const stored = window.localStorage.getItem("dsh-git-workbench:group-by-directory");
      if (stored === "0") return false;
      if (stored === "1") return true;
    } catch {
    }
    return true;
  });
  const [collapsedDirs, setCollapsedDirs] = (0, import_react10.useState)(
    () => savedUi?.collapsedDirs ?? {}
  );
  const [commitSearchQuery, setCommitSearchQuery] = (0, import_react10.useState)(
    () => savedUi?.commitSearchQuery ?? ""
  );
  const [commitFilterOpen, setCommitFilterOpen] = (0, import_react10.useState)(
    () => Boolean(savedUi?.commitSearchQuery)
  );
  const [commitComposerFocused, setCommitComposerFocused] = (0, import_react10.useState)(false);
  const [commitSidebarWidth, setCommitSidebarWidth] = (0, import_react10.useState)(
    () => savedUi?.commitSidebarWidth ?? 300
  );
  const [diffPanePercent, setDiffPanePercent] = (0, import_react10.useState)(
    () => savedUi?.diffPanePercent ?? 44
  );
  const rightColumnRef = (0, import_react10.useRef)(null);
  const toggleGroupByDirectory = () => {
    setGroupByDirectory((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("dsh-git-workbench:group-by-directory", next ? "1" : "0");
      } catch {
      }
      return next;
    });
  };
  const handleStartSidebarResize = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = commitSidebarWidth;
    const onMove = (ev) => {
      const next = Math.max(220, Math.min(520, startWidth + (ev.clientX - startX)));
      setCommitSidebarWidth(next);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
    };
    document.body.style.cursor = "col-resize";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const handleStartDiffResize = (e) => {
    e.preventDefault();
    const colEl = rightColumnRef.current;
    if (!colEl) return;
    const rect = colEl.getBoundingClientRect();
    if (rect.height <= 0) return;
    const onMove = (ev) => {
      const pct = (ev.clientY - rect.top) / rect.height * 100;
      setDiffPanePercent(Math.max(22, Math.min(74, Math.round(pct))));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
    };
    document.body.style.cursor = "row-resize";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const [selectedWorkingFileId, setSelectedWorkingFileId] = (0, import_react10.useState)(
    () => savedUi?.selectedWorkingFileId ?? repo.changes[0]?.id ?? null
  );
  const [commitDiffPreview, setCommitDiffPreview] = (0, import_react10.useState)(() => savedUi?.commitDiffPreview ?? null);
  const [commitMessage, setCommitMessage] = (0, import_react10.useState)(
    () => savedUi?.commitMessage ?? ""
  );
  const [amendMode, setAmendMode] = (0, import_react10.useState)(() => savedUi?.amendMode ?? false);
  const [historyOpen, setHistoryOpen] = (0, import_react10.useState)(false);
  const [newChangelistInput, setNewChangelistInput] = (0, import_react10.useState)({
    open: false,
    name: ""
  });
  const [stashPopover, setStashPopover] = (0, import_react10.useState)({
    open: false,
    advOpen: false,
    asPatch: false,
    targetPaths: null,
    targetLabel: null
  });
  const [stashMessage, setStashMessage] = (0, import_react10.useState)(
    () => savedUi?.stashMessage ?? ""
  );
  const [stashUntracked, setStashUntracked] = (0, import_react10.useState)(
    () => savedUi?.stashUntracked ?? true
  );
  const [stashBoxAsPatch, setStashBoxAsPatch] = (0, import_react10.useState)(false);
  const [selectedStashKey, setSelectedStashKey] = (0, import_react10.useState)(() => {
    if (savedUi?.selectedStashKey) return savedUi.selectedStashKey;
    if (repo.stashes[0]) return `stash:${repo.stashes[0].id}`;
    if (repo.shelves[0]) return `shelf:${repo.shelves[0].id}`;
    return null;
  });
  const [selectedCommitHash, setSelectedCommitHash] = (0, import_react10.useState)(
    () => savedUi?.selectedCommitHash ?? repo.commits[0]?.hash ?? null
  );
  const [rebaseTargetBase, setRebaseTargetBase] = (0, import_react10.useState)(null);
  const [checkedPaths, setCheckedPaths] = (0, import_react10.useState)(
    () => new Set(savedUi?.checkedPaths ?? [])
  );
  const [excludedHunksByPath, setExcludedHunksByPath] = (0, import_react10.useState)(
    () => savedUi?.excludedHunksByPath ?? {}
  );
  const [confirmRollbackFileId, setConfirmRollbackFileId] = (0, import_react10.useState)(null);
  const prevRepoIdRef = (0, import_react10.useRef)(repo.id);
  (0, import_react10.useEffect)(() => {
    if (prevRepoIdRef.current !== repo.id) {
      prevRepoIdRef.current = repo.id;
      setCheckedPaths(/* @__PURE__ */ new Set());
      setExcludedHunksByPath({});
      setConfirmRollbackFileId(null);
    }
  }, [repo.id]);
  (0, import_react10.useEffect)(() => {
    setRepoWorkbenchUiState(effectivePersistKey, {
      compactSection,
      compactDiffReturnSection,
      bottomTab,
      commitSidebarOpen,
      expandedChangelists,
      groupByDirectory,
      collapsedDirs,
      commitSearchQuery,
      commitSidebarWidth,
      diffPanePercent,
      selectedWorkingFileId,
      commitDiffPreview,
      commitMessage,
      amendMode,
      checkedPaths: Array.from(checkedPaths),
      excludedHunksByPath,
      stashMessage,
      stashUntracked,
      selectedShelfId: null,
      selectedStashId: null,
      selectedStashKey,
      selectedCommitHash
    });
  }, [
    effectivePersistKey,
    compactSection,
    compactDiffReturnSection,
    bottomTab,
    commitSidebarOpen,
    expandedChangelists,
    groupByDirectory,
    collapsedDirs,
    commitSearchQuery,
    commitSidebarWidth,
    diffPanePercent,
    selectedWorkingFileId,
    commitDiffPreview,
    commitMessage,
    amendMode,
    checkedPaths,
    excludedHunksByPath,
    stashMessage,
    stashUntracked,
    selectedStashKey,
    selectedCommitHash
  ]);
  (0, import_react10.useEffect)(() => {
    const fileMap = new Map(repo.changes.map((c) => [c.path, c]));
    setCheckedPaths((prev) => {
      let changed = false;
      const next = /* @__PURE__ */ new Set();
      for (const p of prev) {
        if (fileMap.has(p)) {
          next.add(p);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    setExcludedHunksByPath((prev) => {
      let changed = false;
      const next = {};
      for (const [p, ids] of Object.entries(prev)) {
        const file = fileMap.get(p);
        if (!file || file.hunks.length <= 1) {
          changed = true;
          continue;
        }
        const validIds = new Set(file.hunks.map((h) => h.id));
        const kept = ids.filter((id) => validIds.has(id));
        if (kept.length !== ids.length) changed = true;
        if (kept.length > 0 && kept.length < file.hunks.length) {
          next[p] = kept;
        } else if (kept.length !== 0) {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [repo.changes]);
  (0, import_react10.useEffect)(() => {
    if (!focusFileRequest?.relPath) return;
    const norm = (p) => p.replace(/\\/g, "/").replace(/^\/+/, "").toLowerCase();
    const target = norm(focusFileRequest.relPath);
    const matched = repo.changes.find(
      (c) => norm(c.path) === target || norm(c.path).endsWith(`/${target}`)
    );
    if (matched) {
      setCommitDiffPreview(null);
      setSelectedWorkingFileId(matched.id);
      if (isCompact) {
        setCompactSection("diff");
        setCompactDiffReturnSection("commit");
      }
      onNotify?.(`\u5DF2\u5B9A\u4F4D\u5230\u5DE5\u4F5C\u533A\u53D8\u66F4\uFF1A${matched.path}`);
    } else {
      onNotify?.(`\u6587\u4EF6 ${focusFileRequest.relPath} \u5F53\u524D\u65E0\u672A\u63D0\u4EA4\u4FEE\u6539`);
    }
  }, [focusFileRequest?.nonce]);
  const activeWorkingFile = (0, import_react10.useMemo)(
    () => repo.changes.find((c) => c.id === selectedWorkingFileId) ?? repo.changes[0] ?? null,
    [repo.changes, selectedWorkingFileId]
  );
  const unresolvedConflicts = repo.changes.filter(
    (c) => c.type === "U" && !c.conflict?.resolved
  );
  const resolvedConflictsPendingContinue = repo.changes.some(
    (c) => c.type === "U" && c.conflict?.resolved
  );
  const getFileCheckState = (file) => {
    if (!checkedPaths.has(file.path)) return "none";
    if (file.hunks.length <= 1) return "all";
    const excluded = new Set(excludedHunksByPath[file.path] ?? []);
    const includedCount = file.hunks.filter((h) => !excluded.has(h.id)).length;
    if (includedCount <= 0) return "none";
    if (includedCount >= file.hunks.length) return "all";
    return "partial";
  };
  const getFileIncludedHunkCount = (file) => {
    if (!checkedPaths.has(file.path)) return 0;
    if (file.hunks.length === 0) return 0;
    const excluded = new Set(excludedHunksByPath[file.path] ?? []);
    return file.hunks.filter((h) => !excluded.has(h.id)).length;
  };
  const getGroupCheckState = (files) => {
    if (files.length === 0) return "none";
    let allCount = 0;
    let anySelected = false;
    for (const f of files) {
      const st = getFileCheckState(f);
      if (st === "all") {
        allCount++;
        anySelected = true;
      } else if (st === "partial") {
        anySelected = true;
      }
    }
    if (allCount === files.length) return "all";
    if (anySelected) return "partial";
    return "none";
  };
  const selectionSummary = (0, import_react10.useMemo)(() => {
    let filesCount = 0;
    let hunksCount = 0;
    let hasPartial = false;
    const selectedFiles = [];
    for (const f of repo.changes ?? []) {
      const st = getFileCheckState(f);
      if (st === "none") continue;
      filesCount++;
      selectedFiles.push(f);
      if (st === "partial") hasPartial = true;
      hunksCount += (f.hunks?.length ?? 0) > 0 ? getFileIncludedHunkCount(f) : 1;
    }
    return { filesCount, hunksCount, hasPartial, selectedFiles };
  }, [repo.changes, checkedPaths, excludedHunksByPath]);
  const safeStashes = Array.isArray(repo.stashes) ? repo.stashes : [];
  const safeShelves = Array.isArray(repo.shelves) ? repo.shelves : [];
  const totalStashCount = safeStashes.length + safeShelves.length;
  const unifiedStashItems = (0, import_react10.useMemo)(
    () => [
      ...safeStashes.map((stash) => ({
        key: `stash:${stash.id}`,
        kind: "stash",
        stash
      })),
      ...safeShelves.map((shelf) => ({
        key: `shelf:${shelf.id}`,
        kind: "shelf",
        shelf
      }))
    ],
    [safeStashes, safeShelves]
  );
  const activeUnifiedStash = (0, import_react10.useMemo)(
    () => unifiedStashItems.find((item) => item.key === selectedStashKey) ?? unifiedStashItems[0] ?? null,
    [unifiedStashItems, selectedStashKey]
  );
  const isViewingStashTab = isCompact ? compactSection === "stash" : bottomTab === "stash";
  const attemptedStashLoadsRef = (0, import_react10.useRef)(/* @__PURE__ */ new Set());
  (0, import_react10.useEffect)(() => {
    attemptedStashLoadsRef.current.clear();
  }, [repo.id, safeStashes.length]);
  (0, import_react10.useEffect)(() => {
    if (isViewingStashTab && activeUnifiedStash?.kind === "stash" && (activeUnifiedStash.stash.files?.length ?? 0) === 0) {
      const loadKey = `${repo.id}::${activeUnifiedStash.stash.id}::${activeUnifiedStash.stash.index}`;
      if (attemptedStashLoadsRef.current.has(loadKey)) return;
      attemptedStashLoadsRef.current.add(loadKey);
      onLoadStashFiles?.(repo.id, activeUnifiedStash.stash.index);
    }
  }, [isViewingStashTab, activeUnifiedStash, repo.id]);
  const firstLineLength = commitMessage.split("\n")[0]?.length ?? 0;
  const commitsAboveRebaseBase = (0, import_react10.useMemo)(() => {
    if (!rebaseTargetBase) return [];
    const byHash = new Map(repo.commits.map((c) => [c.hash, c]));
    const headCommit = repo.commits.find((c) => c.refs.some((r) => r.kind === "head")) ?? repo.commits[0];
    if (!headCommit || headCommit.hash === rebaseTargetBase.hash) return [];
    const collectAncestors = (startHash) => {
      const visited = /* @__PURE__ */ new Set();
      const queue = [startHash];
      while (queue.length > 0) {
        const h = queue.shift();
        if (visited.has(h)) continue;
        visited.add(h);
        const node = byHash.get(h);
        if (node) {
          for (const p of node.parents) {
            if (!visited.has(p) && byHash.has(p)) queue.push(p);
          }
        }
      }
      return visited;
    };
    const headAncestors = collectAncestors(headCommit.hash);
    if (!headAncestors.has(rebaseTargetBase.hash)) return [];
    const baseAncestors = collectAncestors(rebaseTargetBase.hash);
    return repo.commits.filter(
      (c) => headAncestors.has(c.hash) && !baseAncestors.has(c.hash)
    );
  }, [rebaseTargetBase, repo.commits]);
  const repoConsoleLogs = (0, import_react10.useMemo)(
    () => consoleLogs.filter(
      (l) => l.repoName === repo.name || l.repoName === "Workspace" || l.repoName === "Session"
    ),
    [consoleLogs, repo.name]
  );
  const toggleCheckFile = (file) => {
    const currentState = getFileCheckState(file);
    if (currentState === "all") {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.delete(file.path);
        return next;
      });
    } else {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.add(file.path);
        return next;
      });
    }
    setExcludedHunksByPath((prev) => {
      if (!(file.path in prev)) return prev;
      const next = { ...prev };
      delete next[file.path];
      return next;
    });
  };
  const toggleCheckGroup = (files, checked) => {
    const paths = files.map((f) => f.path);
    setCheckedPaths((prev) => {
      const next = new Set(prev);
      for (const p of paths) {
        if (checked) {
          next.add(p);
        } else {
          next.delete(p);
        }
      }
      return next;
    });
    setExcludedHunksByPath((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const p of paths) {
        if (p in next) {
          delete next[p];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  };
  const toggleHunkCheck = (file, hunkId) => {
    if (file.hunks.length <= 1) {
      toggleCheckFile(file);
      return;
    }
    if (!checkedPaths.has(file.path)) {
      const others = file.hunks.filter((h) => h.id !== hunkId).map((h) => h.id);
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.add(file.path);
        return next;
      });
      setExcludedHunksByPath((prev) => {
        const next = { ...prev };
        if (others.length > 0) next[file.path] = others;
        else delete next[file.path];
        return next;
      });
      return;
    }
    const currentExcluded = new Set(excludedHunksByPath[file.path] ?? []);
    if (currentExcluded.has(hunkId)) {
      currentExcluded.delete(hunkId);
    } else {
      currentExcluded.add(hunkId);
    }
    const remainingIncluded = file.hunks.filter((h) => !currentExcluded.has(h.id)).length;
    if (remainingIncluded <= 0) {
      setCheckedPaths((prev) => {
        const next = new Set(prev);
        next.delete(file.path);
        return next;
      });
      setExcludedHunksByPath((prev) => {
        if (!(file.path in prev)) return prev;
        const next = { ...prev };
        delete next[file.path];
        return next;
      });
    } else if (currentExcluded.size === 0) {
      setExcludedHunksByPath((prev) => {
        if (!(file.path in prev)) return prev;
        const next = { ...prev };
        delete next[file.path];
        return next;
      });
    } else {
      setExcludedHunksByPath((prev) => ({
        ...prev,
        [file.path]: Array.from(currentExcluded)
      }));
    }
  };
  const handleSubmitUnifiedStash = (opts) => {
    if (repo.changes.length === 0) return;
    const targetPaths = opts.explicitPaths && opts.explicitPaths.length > 0 ? opts.explicitPaths : selectionSummary.filesCount > 0 ? selectionSummary.selectedFiles.map((f) => f.path) : void 0;
    if (opts.asPatch) {
      onShelveChangelist(
        repo.id,
        targetPaths ? "__CHECKED__" : "__ALL__",
        opts.message.trim() || `WIP (${repo.currentBranch})`,
        targetPaths ?? repo.changes.map((c) => c.path)
      );
    } else {
      onSaveStash(repo.id, opts.message.trim(), opts.includeUntracked, targetPaths);
    }
    setStashMessage("");
    setStashPopover({
      open: false,
      advOpen: false,
      asPatch: false,
      targetPaths: null,
      targetLabel: null
    });
    if (isCompact) {
      setCompactSection("stash");
    } else {
      setBottomTab("stash");
    }
  };
  const handleTriggerCommit = async (pushAfter) => {
    const msg = commitMessage.trim();
    if (!msg && !amendMode) return;
    if (repo.changes.length === 0 && !amendMode) return;
    let selection;
    if (selectionSummary.filesCount > 0) {
      const fullFilePaths = [];
      const partialFiles = [];
      for (const f of selectionSummary.selectedFiles) {
        const st = getFileCheckState(f);
        if (st === "all" || f.hunks.length <= 1) {
          fullFilePaths.push(f.path);
        } else {
          const excluded = new Set(excludedHunksByPath[f.path] ?? []);
          const hunksToStage = f.hunks.filter((h) => !excluded.has(h.id) && !h.staged);
          const hunksToUnstage = f.hunks.filter((h) => excluded.has(h.id) && h.staged);
          partialFiles.push({
            filePath: f.path,
            hunksToStage,
            hunksToUnstage
          });
        }
      }
      selection = { fullFilePaths, partialFiles };
    } else if (!amendMode && repo.changes.length > 0) {
      selection = {
        fullFilePaths: repo.changes.map((c) => c.path),
        partialFiles: []
      };
    }
    const ok = await onCommit(
      repo.id,
      msg || repo.commits[0]?.subject || "chore: amend commit",
      amendMode,
      pushAfter,
      void 0,
      selection
    );
    if (ok !== false) {
      setCheckedPaths(/* @__PURE__ */ new Set());
      setExcludedHunksByPath({});
      setCommitMessage("");
      setAmendMode(false);
    }
  };
  const inProgressState = unresolvedConflicts.length > 0 || resolvedConflictsPendingContinue || Boolean(repo.isRebasing) || Boolean(repo.isMerging) || Boolean(repo.isCherryPicking);
  const inProgressLabel = repo.isRebasing ? "\u53D8\u57FA (Rebase)" : repo.isCherryPicking ? "Cherry-Pick" : "\u5408\u5E76 (Merge)";
  const openDiffSection = (returnTo = "commit") => {
    setCompactDiffReturnSection(returnTo);
    if (isCompact) {
      setCompactSection("diff");
    }
  };
  const filteredChanges = (0, import_react10.useMemo)(() => {
    const q = commitSearchQuery.trim().toLowerCase();
    if (!q) return repo.changes;
    return repo.changes.filter((c) => c.path.toLowerCase().includes(q));
  }, [repo.changes, commitSearchQuery]);
  const handleExpandAllDirs = () => {
    setCollapsedDirs({});
    const nextCl = {};
    for (const cl of repo.changelists) nextCl[cl.id] = true;
    setExpandedChangelists(nextCl);
  };
  const handleCollapseAllDirs = () => {
    const next = {};
    const collectDirs = (clId, nodes) => {
      for (const n of nodes) {
        next[`${clId}::${n.path}`] = true;
        collectDirs(clId, n.dirs);
      }
    };
    for (const cl of repo.changelists) {
      const filesInCl = filteredChanges.filter((f) => f.changelistId === cl.id);
      const { dirs } = buildCompactDirectoryTree(filesInCl);
      collectDirs(cl.id, dirs);
    }
    setCollapsedDirs(next);
  };
  const handleWorkingListKeyDown = (e) => {
    if (filteredChanges.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const idx = filteredChanges.findIndex((f) => f.id === activeWorkingFile?.id);
      const nextIdx = e.key === "ArrowDown" ? (idx + 1 + filteredChanges.length) % filteredChanges.length : (idx - 1 + filteredChanges.length) % filteredChanges.length;
      const target = filteredChanges[nextIdx];
      if (target) {
        setCommitDiffPreview(null);
        setSelectedWorkingFileId(target.id);
      }
    } else if (e.key === "Enter" && isCompact && activeWorkingFile) {
      e.preventDefault();
      setCommitDiffPreview(null);
      openDiffSection("commit");
    }
  };
  const renderCommitPanel = () => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    "aside",
    {
      style: !isCompact ? { width: commitSidebarWidth } : void 0,
      className: isCompact ? "flex-1 w-full bg-[#2B2D30] flex flex-col min-h-0" : "bg-[#2B2D30] flex flex-col min-h-0 shrink-0",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-2.5 py-1.5 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between gap-1.5 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5 min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(GitCommitHorizontal, { className: "w-3.5 h-3.5 text-[#548AF7] shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-xs font-semibold text-[#DFE1E5] shrink-0", children: "\u53D8\u66F4" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[11px] font-mono tabular-nums text-[#868A91] truncate", children: selectionSummary.filesCount > 0 ? `\u5DF2\u9009 ${selectionSummary.filesCount}/${repo.changes.length}` : `${repo.changes.length} \u5904\u4FEE\u6539` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-0.5 shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "button",
              {
                type: "button",
                disabled: repo.changes.length === 0,
                onClick: () => setStashPopover(
                  (prev) => prev.open && !prev.targetPaths ? { ...prev, open: false } : {
                    open: true,
                    advOpen: false,
                    asPatch: false,
                    targetPaths: null,
                    targetLabel: null
                  }
                ),
                title: selectionSummary.filesCount > 0 ? `\u5C06\u5DF2\u52FE\u9009\u7684 ${selectionSummary.filesCount} \u4E2A\u6587\u4EF6\u4FDD\u5B58\u5230\u50A8\u85CF\u7BB1` : "\u5C06\u5F53\u524D\u5DE5\u4F5C\u533A\u5168\u90E8\u6539\u52A8\u4FDD\u5B58\u5230\u50A8\u85CF\u7BB1",
                className: `h-6 px-1.5 rounded disabled:opacity-40 text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${stashPopover.open ? "bg-[#2E436E] text-white" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3 h-3 text-[#E0A545]" }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: selectionSummary.filesCount > 0 ? `\u50A8\u85CF\u5DF2\u9009 (${selectionSummary.filesCount})` : "\u50A8\u85CF\u5168\u90E8" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => {
                  setCommitFilterOpen((v) => {
                    if (v) setCommitSearchQuery("");
                    return !v;
                  });
                },
                title: "\u6309\u6587\u4EF6\u540D\u8FC7\u6EE4\u53D8\u66F4",
                className: `p-1 rounded cursor-pointer transition-colors ${commitFilterOpen || commitSearchQuery ? "bg-[#2E436E] text-white" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Search, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: toggleGroupByDirectory,
                title: groupByDirectory ? "\u5F53\u524D\uFF1A\u6309\u76EE\u5F55\u5206\u7EC4\u663E\u793A\uFF08\u70B9\u51FB\u5207\u6362\u4E3A\u5E73\u94FA\u5217\u8868\uFF09" : "\u5F53\u524D\uFF1A\u5E73\u94FA\u5217\u8868\u663E\u793A\uFF08\u70B9\u51FB\u6309\u76EE\u5F55\u5206\u7EC4\u663E\u793A\uFF09",
                className: `p-1 rounded cursor-pointer transition-colors ${groupByDirectory ? "bg-[#2E436E] text-white" : "hover:bg-[#323438] text-[#9DA0A8] hover:text-white"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderTree, { className: "w-3.5 h-3.5" })
              }
            ),
            groupByDirectory && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  onClick: handleExpandAllDirs,
                  title: "\u5C55\u5F00\u5168\u90E8\u76EE\u5F55",
                  className: "p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors",
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronsUpDown, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  onClick: handleCollapseAllDirs,
                  title: "\u6298\u53E0\u5168\u90E8\u76EE\u5F55",
                  className: "p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors",
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronsDownUp, { className: "w-3.5 h-3.5" })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setNewChangelistInput({ open: true, name: "" }),
                title: "\u65B0\u5EFA Changelist",
                className: "p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderPlus, { className: "w-3.5 h-3.5" })
              }
            ),
            !isCompact && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setCommitSidebarOpen(false),
                title: "\u6536\u8D77 Commit \u9762\u677F",
                className: "p-1 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white cursor-pointer transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PanelLeft, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }),
        commitFilterOpen && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-2.5 py-1.5 border-b border-[#393B40] bg-[#1E1F22] flex items-center gap-1.5 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Search, { className: "w-3 h-3 text-[#868A91] shrink-0" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "text",
              value: commitSearchQuery,
              onChange: (e) => setCommitSearchQuery(e.target.value),
              placeholder: "\u8FC7\u6EE4\u53D8\u66F4\u6587\u4EF6\u8DEF\u5F84...",
              autoFocus: true,
              className: "flex-1 bg-transparent text-[11px] text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
            }
          ),
          commitSearchQuery && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setCommitSearchQuery(""),
              className: "p-0.5 text-[#868A91] hover:text-white cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(X, { className: "w-3 h-3" })
            }
          )
        ] }),
        stashPopover.open && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-2.5 border-b border-[#393B40] bg-[#1E1F22] space-y-2 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-2 text-[11px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[#DFE1E5] font-medium truncate", children: [
              "\u50A8\u85CF\u5230\u50A8\u85CF\u7BB1 \xB7",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[#E0A545] font-mono", children: stashPopover.targetPaths && stashPopover.targetPaths.length > 0 ? stashPopover.targetLabel || `${stashPopover.targetPaths.length} \u4E2A\u6587\u4EF6` : selectionSummary.filesCount > 0 ? `\u5DF2\u52FE\u9009 ${selectionSummary.filesCount} \u4E2A\u6587\u4EF6` : `\u5168\u90E8 ${repo.changes.length} \u4E2A\u53D8\u66F4` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setStashPopover((p) => ({ ...p, open: false })),
                className: "p-0.5 text-[#868A91] hover:text-white cursor-pointer",
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(X, { className: "w-3 h-3" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "text",
              value: stashMessage,
              onChange: (e) => setStashMessage(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSubmitUnifiedStash({
                    message: stashMessage,
                    includeUntracked: stashUntracked,
                    asPatch: stashPopover.asPatch,
                    explicitPaths: stashPopover.targetPaths
                  });
                } else if (e.key === "Escape") {
                  setStashPopover((p) => ({ ...p, open: false }));
                }
              },
              placeholder: "\u8F93\u5165\u50A8\u85CF\u8BF4\u660E\uFF08\u53EF\u9009\uFF0C\u9ED8\u8BA4 WIP\uFF09...",
              autoFocus: true,
              className: "w-full h-7 px-2 rounded bg-[#2B2D30] border border-[#3574F0] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => setStashPopover((p) => ({ ...p, advOpen: !p.advOpen })),
                className: "text-[11px] text-[#868A91] hover:text-[#DFE1E5] flex items-center gap-1 cursor-pointer select-none",
                children: [
                  stashPopover.advOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronDown, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronRight, { className: "w-3 h-3" }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
                    "\u9AD8\u7EA7\u5B58\u50A8\u9009\u9879\uFF08",
                    stashPopover.asPatch ? "\u672C\u5730\u79BB\u7EBF\u8865\u4E01" : "\u9ED8\u8BA4\u539F\u751F Git Stash",
                    "\uFF09"
                  ] })
                ]
              }
            ),
            stashPopover.advOpen && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mt-1.5 pl-4 space-y-1.5 text-[11px] text-[#9DA0A8]", children: [
              !stashPopover.asPatch && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: stashUntracked,
                    onChange: (e) => setStashUntracked(e.target.checked),
                    className: "rounded border-[#4E5157] bg-[#2B2D30] accent-[#3574F0]"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u5305\u542B\u672A\u8FFD\u8E2A\u6587\u4EF6 (-u)" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: stashPopover.asPatch,
                    onChange: (e) => setStashPopover((p) => ({ ...p, asPatch: e.target.checked })),
                    className: "rounded border-[#4E5157] bg-[#2B2D30] accent-[#3574F0]"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u5B58\u4E3A\u672C\u5730\u79BB\u7EBF\u8865\u4E01\uFF08\u4E0D\u5199\u5165 git stash \u6808\uFF09" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex justify-end gap-1.5 pt-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setStashPopover((p) => ({ ...p, open: false })),
                className: "h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white cursor-pointer",
                children: "\u53D6\u6D88"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                onClick: () => handleSubmitUnifiedStash({
                  message: stashMessage,
                  includeUntracked: stashUntracked,
                  asPatch: stashPopover.asPatch,
                  explicitPaths: stashPopover.targetPaths
                }),
                className: "h-6 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] font-medium text-white cursor-pointer",
                children: "\u786E\u8BA4\u50A8\u85CF"
              }
            )
          ] })
        ] }),
        newChangelistInput.open && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-2 border-b border-[#393B40] bg-[#1E1F22] flex items-center gap-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "text",
              value: newChangelistInput.name,
              onChange: (e) => setNewChangelistInput({ open: true, name: e.target.value }),
              placeholder: "\u65B0 Changelist \u540D\u79F0...",
              autoFocus: true,
              className: "flex-1 h-6 px-2 rounded bg-[#2B2D30] border border-[#3574F0] text-xs text-[#DFE1E5] focus:outline-none"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              type: "button",
              onClick: () => {
                if (newChangelistInput.name.trim()) {
                  onCreateChangelist(repo.id, newChangelistInput.name.trim());
                }
                setNewChangelistInput({ open: false, name: "" });
              },
              className: "h-6 px-2 rounded bg-[#3574F0] text-[11px] text-white cursor-pointer",
              children: "\u521B\u5EFA"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "div",
          {
            tabIndex: 0,
            onKeyDown: handleWorkingListKeyDown,
            className: "flex-1 overflow-y-auto py-1.5 space-y-1 focus:outline-none",
            children: repo.changelists.map((cl) => {
              const filesInCl = filteredChanges.filter((f) => f.changelistId === cl.id);
              const isExpanded = expandedChangelists[cl.id] ?? true;
              const clCheckState = getGroupCheckState(filesInCl);
              const allChecked = clCheckState === "all";
              const someChecked = clCheckState === "partial";
              if (cl.isSystemUnversioned && filesInCl.length === 0) return null;
              return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-xs", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "div",
                  {
                    onContextMenu: (e) => {
                      const unstagedInCl = filesInCl.filter((f) => !f.staged || f.partiallyStaged).map((f) => f.path);
                      const stagedInCl = filesInCl.filter((f) => f.staged || f.partiallyStaged).map((f) => f.path);
                      const items = [
                        {
                          id: "toggle-select-cl",
                          label: allChecked ? "\u53D6\u6D88\u5168\u9009\u672C\u7EC4" : "\u5168\u9009\u672C\u7EC4\u6587\u4EF6",
                          icon: allChecked ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Square, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SquareCheckBig, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                          disabled: filesInCl.length === 0,
                          onSelect: () => toggleCheckGroup(filesInCl, !allChecked)
                        },
                        {
                          id: "stash-cl",
                          label: "\u50A8\u85CF\u672C\u5217\u8868\u5230\u50A8\u85CF\u7BB1...",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                          disabled: filesInCl.length === 0,
                          dividerBefore: true,
                          onSelect: () => {
                            setStashMessage(cl.comment || `${cl.name}`);
                            setStashPopover({
                              open: true,
                              advOpen: false,
                              asPatch: false,
                              targetPaths: filesInCl.map((f) => f.path),
                              targetLabel: `${cl.name} (${filesInCl.length} \u4E2A\u6587\u4EF6)`
                            });
                          }
                        },
                        {
                          id: "stage-cl",
                          label: `Git Add \u6682\u5B58\u672C\u7EC4 (${unstagedInCl.length})`,
                          icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Plus, { className: "w-3.5 h-3.5 text-[#57965C]" }),
                          disabled: unstagedInCl.length === 0,
                          dividerBefore: true,
                          onSelect: () => onStageFiles(repo.id, unstagedInCl, true)
                        },
                        {
                          id: "unstage-cl",
                          label: `\u53D6\u6D88\u672C\u7EC4\u6682\u5B58 (${stagedInCl.length})`,
                          icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Minus, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                          disabled: stagedInCl.length === 0,
                          onSelect: () => onStageFiles(repo.id, stagedInCl, false)
                        },
                        {
                          id: "new-cl",
                          label: "\u65B0\u5EFA Changelist...",
                          icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderPlus, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                          dividerBefore: true,
                          onSelect: () => setNewChangelistInput({ open: true, name: "" })
                        },
                        {
                          id: "toggle-group-dir",
                          label: groupByDirectory ? "\u5207\u6362\u4E3A\u5E73\u94FA\u663E\u793A" : "\u6309\u76EE\u5F55\u5206\u7EC4\u663E\u793A",
                          icon: groupByDirectory ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(List, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderTree, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                          onSelect: toggleGroupByDirectory
                        }
                      ];
                      openContextMenu(e, items, `${cl.name} (${filesInCl.length})`);
                    },
                    className: "group px-2 py-1 flex items-center justify-between gap-1 hover:bg-[#2F3136]",
                    children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => setExpandedChangelists((prev) => ({
                            ...prev,
                            [cl.id]: !isExpanded
                          })),
                          className: "text-[#868A91] hover:text-white cursor-pointer",
                          children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                        "input",
                        {
                          type: "checkbox",
                          ref: (el) => {
                            if (el) el.indeterminate = someChecked;
                          },
                          checked: allChecked,
                          disabled: filesInCl.length === 0,
                          onChange: () => toggleCheckGroup(filesInCl, !allChecked),
                          title: allChecked ? "\u53D6\u6D88\u5168\u9009" : "\u52FE\u9009\u6B64\u5217\u8868\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4",
                          className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                        "span",
                        {
                          className: `font-medium truncate ${cl.isDefault ? "text-[#DFE1E5]" : cl.isSystemUnversioned ? "text-[#D16969]" : "text-[#548AF7]"}`,
                          children: cl.name
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[11px] font-mono tabular-nums text-[#6F737A]", children: [
                        "(",
                        filesInCl.length,
                        ")"
                      ] })
                    ] })
                  }
                ),
                isExpanded && (() => {
                  const renderWorkingFileRow = (file, showDirPath) => {
                    const isSelected = !commitDiffPreview && activeWorkingFile?.id === file.id;
                    const fileName = file.path.split("/").pop() ?? file.path;
                    const dirPath = file.path.includes("/") ? file.path.slice(0, file.path.lastIndexOf("/")) : "";
                    const checkState = getFileCheckState(file);
                    const includedHunks = getFileIncludedHunkCount(file);
                    const isConfirmingRollback = confirmRollbackFileId === file.id;
                    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                      "div",
                      {
                        onClick: () => {
                          setCommitDiffPreview(null);
                          setSelectedWorkingFileId(file.id);
                        },
                        onDoubleClick: () => {
                          setCommitDiffPreview(null);
                          setSelectedWorkingFileId(file.id);
                          openDiffSection("commit");
                        },
                        onContextMenu: (e) => {
                          setCommitDiffPreview(null);
                          setSelectedWorkingFileId(file.id);
                          const isChecked = checkState !== "none";
                          const otherChangelists = repo.changelists.filter(
                            (c) => !c.isSystemUnversioned && c.id !== file.changelistId
                          );
                          const items = [
                            {
                              id: "open-source",
                              label: file.type === "D" ? "\u67E5\u770B HEAD \u7248\u672C\u6E90\u7801" : "\u67E5\u770B\u6E90\u6587\u4EF6 (DSH)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                              onSelect: () => onOpenSourceFile?.(
                                repo.id,
                                file.path,
                                file.type === "D" ? { ref: "HEAD", forceModal: true } : void 0
                              )
                            },
                            {
                              id: "open-diff",
                              label: "\u67E5\u770B Diff \u5BF9\u6BD4",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileDiff, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              onSelect: () => {
                                setCommitDiffPreview(null);
                                setSelectedWorkingFileId(file.id);
                                openDiffSection("commit");
                              }
                            },
                            {
                              id: "toggle-check",
                              label: isChecked ? "\u53D6\u6D88\u52FE\u9009\u672C\u6B21\u63D0\u4EA4" : "\u52FE\u9009\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4",
                              icon: isChecked ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Square, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SquareCheckBig, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                              dividerBefore: true,
                              onSelect: () => toggleCheckFile(file)
                            },
                            {
                              id: "stash-file",
                              label: "\u50A8\u85CF\u6B64\u6587\u4EF6\u5230\u50A8\u85CF\u7BB1...",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                              onSelect: () => {
                                setStashMessage(`WIP: ${fileName}`);
                                setStashPopover({
                                  open: true,
                                  advOpen: false,
                                  asPatch: false,
                                  targetPaths: [file.path],
                                  targetLabel: fileName
                                });
                              }
                            },
                            {
                              id: "stage-file",
                              label: "Git Add (\u624B\u52A8\u6682\u5B58\u6B64\u6587\u4EF6)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Plus, { className: "w-3.5 h-3.5 text-[#57965C]" }),
                              disabled: file.staged && !file.partiallyStaged,
                              dividerBefore: true,
                              onSelect: () => onStageFiles(repo.id, [file.path], true)
                            },
                            {
                              id: "unstage-file",
                              label: "\u53D6\u6D88\u6682\u5B58 (Unstage)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Minus, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                              disabled: !file.staged && !file.partiallyStaged,
                              onSelect: () => onStageFiles(repo.id, [file.path], false)
                            }
                          ];
                          if (file.type !== "?" && otherChangelists.length > 0) {
                            otherChangelists.forEach((targetCl, idx) => {
                              items.push({
                                id: `move-cl-${targetCl.id}`,
                                label: `\u79FB\u81F3\u5217\u8868\uFF1A${targetCl.name}`,
                                icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderPlus, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                                dividerBefore: idx === 0,
                                onSelect: () => onMoveToChangelist(repo.id, file.id, targetCl.id)
                              });
                            });
                          }
                          items.push(
                            {
                              id: "rollback-file",
                              label: file.type === "?" ? "\u5220\u9664\u672A\u8FFD\u8E2A\u6587\u4EF6 (Rollback)" : "\u64A4\u9500\u6587\u4EF6\u6539\u52A8 (Rollback)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#F75464]" }),
                              danger: true,
                              dividerBefore: true,
                              onSelect: () => setConfirmRollbackFileId(file.id)
                            },
                            {
                              id: "copy-rel-path",
                              label: "\u590D\u5236\u76F8\u5BF9\u8DEF\u5F84",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              dividerBefore: true,
                              onSelect: () => {
                                void copyTextToClipboard(file.path).then((ok) => {
                                  if (ok) onNotify?.(`\u5DF2\u590D\u5236\u8DEF\u5F84\uFF1A${file.path}`);
                                });
                              }
                            },
                            {
                              id: "copy-abs-path",
                              label: "\u590D\u5236\u7EDD\u5BF9\u8DEF\u5F84",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              onSelect: () => {
                                const abs = joinRepoPath(repo.path, file.path);
                                void copyTextToClipboard(abs).then((ok) => {
                                  if (ok) onNotify?.(`\u5DF2\u590D\u5236\u7EDD\u5BF9\u8DEF\u5F84\uFF1A${abs}`);
                                });
                              }
                            }
                          );
                          openContextMenu(e, items, file.path);
                        },
                        className: `group pr-2 pl-2 py-1 rounded flex items-center justify-between gap-2 cursor-pointer ${isSelected ? "bg-[#2E436E] text-white" : "hover:bg-[#2F3136]"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5 min-w-0 flex-1", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "input",
                              {
                                type: "checkbox",
                                ref: (el) => {
                                  if (el) el.indeterminate = checkState === "partial";
                                },
                                checked: checkState === "all",
                                onClick: (e) => e.stopPropagation(),
                                onChange: () => toggleCheckFile(file),
                                title: checkState === "all" ? "\u5DF2\u52FE\u9009\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4\uFF08\u70B9\u51FB\u53D6\u6D88\uFF09" : checkState === "partial" ? `\u5DF2\u52FE\u9009 ${includedHunks}/${file.hunks.length} \u4E2A\u4EE3\u7801\u5757\uFF08\u70B9\u51FB\u5168\u9009\uFF09` : "\u52FE\u9009\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4",
                                className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                              }
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "span",
                              {
                                className: `font-mono text-[11px] truncate ${file.type === "U" ? "text-[#F75464] font-semibold" : file.type === "?" ? "text-[#D16969]" : file.type === "A" ? "text-[#57965C]" : file.type === "D" ? "text-[#868A91] line-through" : file.type === "R" ? "text-[#B388FF]" : "text-[#548AF7]"}`,
                                title: file.path,
                                children: fileName
                              }
                            ),
                            checkState === "partial" && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                              "span",
                              {
                                title: `\u5DF2\u5728 Diff \u4E2D\u52FE\u9009 ${includedHunks}/${file.hunks.length} \u4E2A\u4EE3\u7801\u5757`,
                                className: "text-[10px] font-mono tabular-nums text-[#E0A545] shrink-0",
                                children: [
                                  includedHunks,
                                  "/",
                                  file.hunks.length,
                                  " \u5757"
                                ]
                              }
                            ),
                            showDirPath && dirPath && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[10px] font-mono text-[#6F737A] truncate", children: dirPath })
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                            "div",
                            {
                              className: `${isCompact || isSelected || isConfirmingRollback ? "opacity-100" : "opacity-0 group-hover:opacity-100"} flex items-center gap-0.5 shrink-0`,
                              onClick: (e) => e.stopPropagation(),
                              children: isConfirmingRollback ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
                                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => {
                                      setConfirmRollbackFileId(null);
                                      onRollbackFile(repo.id, file.id);
                                    },
                                    className: "h-5 px-1.5 rounded bg-[#F75464] hover:bg-[#ff6978] text-[10px] font-medium text-white cursor-pointer whitespace-nowrap",
                                    children: "\u786E\u8BA4\u64A4\u9500"
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => setConfirmRollbackFileId(null),
                                    className: "h-5 px-1.5 rounded bg-[#1E1F22] hover:bg-[#323438] text-[10px] text-[#9DA0A8] hover:text-white cursor-pointer whitespace-nowrap",
                                    children: "\u53D6\u6D88"
                                  }
                                )
                              ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
                                isCompact && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => {
                                      setCommitDiffPreview(null);
                                      setSelectedWorkingFileId(file.id);
                                      openDiffSection("commit");
                                    },
                                    title: "\u67E5\u770B\u6587\u4EF6 Diff",
                                    className: "px-1.5 py-0.5 rounded hover:bg-[#3574F0] text-[10px] text-[#9DA0A8] hover:text-white flex items-center gap-0.5 cursor-pointer transition-colors",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileDiff, { className: "w-3 h-3" }),
                                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Diff" })
                                    ]
                                  }
                                ),
                                repo.changelists.filter((c) => !c.isSystemUnversioned).length > 1 && file.type !== "?" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                  "select",
                                  {
                                    value: file.changelistId,
                                    onChange: (e) => onMoveToChangelist(
                                      repo.id,
                                      file.id,
                                      e.target.value
                                    ),
                                    title: "\u79FB\u52A8\u5230\u5176\u4ED6 Changelist",
                                    className: "h-5 max-w-[70px] bg-[#1E1F22] border border-[#393B40] rounded text-[10px] text-[#9DA0A8] focus:outline-none",
                                    children: repo.changelists.filter((c) => !c.isSystemUnversioned).map((targetCl) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: targetCl.id, children: targetCl.name }, targetCl.id))
                                  }
                                ),
                                onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => onOpenSourceFile(
                                      repo.id,
                                      file.path,
                                      file.type === "D" ? { ref: "HEAD", forceModal: true } : void 0
                                    ),
                                    title: file.type === "D" ? "\u67E5\u770B HEAD \u7248\u672C\u6E90\u6587\u4EF6" : "\u5728 DSH \u6587\u4EF6\u67E5\u770B\u5668\u4E2D\u6253\u5F00\u6E90\u6587\u4EF6",
                                    className: "p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer",
                                    children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3 h-3" })
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => setConfirmRollbackFileId(file.id),
                                    title: "\u64A4\u9500\u6587\u4EF6\u6539\u52A8 (Rollback)",
                                    className: "p-0.5 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer",
                                    children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RotateCcw, { className: "w-3 h-3" })
                                  }
                                )
                              ] })
                            }
                          )
                        ]
                      },
                      file.id
                    );
                  };
                  const renderDirNode = (node) => {
                    const dirKey = `${cl.id}::${node.path}`;
                    const dirExpanded = !collapsedDirs[dirKey];
                    const dirPaths = node.allFiles.map((f) => f.path);
                    const dirCheckState = getGroupCheckState(node.allFiles);
                    const dirAllChecked = dirCheckState === "all";
                    const dirSomeChecked = dirCheckState === "partial";
                    const unstagedInDir = node.allFiles.filter((f) => !f.staged || f.partiallyStaged).map((f) => f.path);
                    const stagedInDir = node.allFiles.filter((f) => f.staged || f.partiallyStaged).map((f) => f.path);
                    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                        "div",
                        {
                          onClick: () => setCollapsedDirs((prev) => ({
                            ...prev,
                            [dirKey]: dirExpanded
                          })),
                          onContextMenu: (e) => {
                            openContextMenu(
                              e,
                              [
                                {
                                  id: "dir-toggle-select",
                                  label: dirAllChecked ? "\u53D6\u6D88\u5168\u9009\u672C\u76EE\u5F55" : "\u5168\u9009\u672C\u76EE\u5F55\u6587\u4EF6",
                                  icon: dirAllChecked ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Square, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SquareCheckBig, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                                  onSelect: () => toggleCheckGroup(node.allFiles, !dirAllChecked)
                                },
                                {
                                  id: "dir-stash",
                                  label: "\u50A8\u85CF\u672C\u76EE\u5F55\u5230\u50A8\u85CF\u7BB1...",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                                  dividerBefore: true,
                                  onSelect: () => {
                                    setStashMessage(`WIP: ${node.path}`);
                                    setStashPopover({
                                      open: true,
                                      advOpen: false,
                                      asPatch: false,
                                      targetPaths: dirPaths,
                                      targetLabel: `${node.label} (${dirPaths.length} \u4E2A\u6587\u4EF6)`
                                    });
                                  }
                                },
                                {
                                  id: "dir-stage",
                                  label: `Git Add \u6682\u5B58\u672C\u76EE\u5F55 (${unstagedInDir.length})`,
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Plus, { className: "w-3.5 h-3.5 text-[#57965C]" }),
                                  disabled: unstagedInDir.length === 0,
                                  dividerBefore: true,
                                  onSelect: () => onStageFiles(repo.id, unstagedInDir, true)
                                },
                                {
                                  id: "dir-unstage",
                                  label: `\u53D6\u6D88\u672C\u76EE\u5F55\u6682\u5B58 (${stagedInDir.length})`,
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Minus, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                                  disabled: stagedInDir.length === 0,
                                  onSelect: () => onStageFiles(repo.id, stagedInDir, false)
                                },
                                {
                                  id: "dir-copy-path",
                                  label: "\u590D\u5236\u76EE\u5F55\u8DEF\u5F84",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                                  dividerBefore: true,
                                  onSelect: () => {
                                    void copyTextToClipboard(node.path).then((ok) => {
                                      if (ok) onNotify?.(`\u5DF2\u590D\u5236\u76EE\u5F55\u8DEF\u5F84\uFF1A${node.path}`);
                                    });
                                  }
                                },
                                {
                                  id: "dir-flat-mode",
                                  label: "\u5207\u6362\u4E3A\u5E73\u94FA\u663E\u793A",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(List, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                                  onSelect: toggleGroupByDirectory
                                }
                              ],
                              `${node.path} (${node.allFiles.length})`
                            );
                          },
                          className: "px-1.5 py-1 rounded flex items-center gap-1.5 hover:bg-[#2F3136] cursor-pointer select-none",
                          title: node.path,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[#868A91] shrink-0", children: dirExpanded ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronDown, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronRight, { className: "w-3 h-3" }) }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "input",
                              {
                                type: "checkbox",
                                ref: (el) => {
                                  if (el) el.indeterminate = dirSomeChecked;
                                },
                                checked: dirAllChecked,
                                onClick: (e) => e.stopPropagation(),
                                onChange: () => toggleCheckGroup(node.allFiles, !dirAllChecked),
                                title: dirAllChecked ? "\u53D6\u6D88\u5168\u9009\u6B64\u76EE\u5F55" : "\u52FE\u9009\u6B64\u76EE\u5F55\u5168\u90E8\u6587\u4EF6\u7EB3\u5165\u672C\u6B21\u63D0\u4EA4",
                                className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                              }
                            ),
                            dirExpanded ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FolderOpen, { className: "w-3.5 h-3.5 text-[#C4A56B] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Folder, { className: "w-3.5 h-3.5 text-[#C4A56B] shrink-0" }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[11px] text-[#C8CCD4] truncate", children: node.label }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[10px] font-mono tabular-nums text-[#6F737A] shrink-0", children: [
                              "(",
                              node.allFiles.length,
                              ")"
                            ] })
                          ]
                        }
                      ),
                      dirExpanded && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "pl-4 space-y-0.5", children: [
                        node.dirs.map(renderDirNode),
                        node.files.map((f) => renderWorkingFileRow(f, false))
                      ] })
                    ] }, dirKey);
                  };
                  if (filesInCl.length === 0) {
                    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pl-5", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "px-3 py-1 text-[11px] text-[#6F737A]", children: "\u65E0\u53D8\u66F4\u6587\u4EF6" }) });
                  }
                  if (!groupByDirectory) {
                    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pl-5 space-y-0.5", children: filesInCl.map((file) => renderWorkingFileRow(file, true)) });
                  }
                  const { dirs, rootFiles } = buildCompactDirectoryTree(filesInCl);
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "pl-3.5 space-y-0.5", children: [
                    dirs.map(renderDirNode),
                    rootFiles.map((file) => renderWorkingFileRow(file, false))
                  ] });
                })()
              ] }, cl.id);
            })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-3 border-t border-[#393B40] bg-[#26282E] space-y-2 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between text-[11px] text-[#868A91]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer text-[#DFE1E5]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: amendMode,
                  onChange: (e) => {
                    const checked = e.target.checked;
                    setAmendMode(checked);
                    if (checked && !commitMessage.trim() && repo.commits[0]) {
                      const top = repo.commits[0];
                      setCommitMessage(
                        top.body ? `${top.subject}

${top.body}` : top.subject
                      );
                    }
                  },
                  className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Amend" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "span",
                {
                  className: `font-mono tabular-nums ${firstLineLength > 72 ? "text-[#E0A545]" : "text-[#6F737A]"}`,
                  children: [
                    firstLineLength,
                    "/72"
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "relative", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setHistoryOpen((o) => !o),
                    title: "Commit History (\u5386\u53F2\u63D0\u4EA4\u6D88\u606F)",
                    className: "p-1 rounded hover:bg-[#393B40] text-[#9DA0A8] hover:text-white cursor-pointer",
                    children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(History, { className: "w-3.5 h-3.5" })
                  }
                ),
                historyOpen && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "absolute right-0 bottom-7 w-64 bg-[#2B2D30] border border-[#393B40] rounded shadow-xl py-1 z-30", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "px-2.5 py-1 text-[10px] text-[#868A91] border-b border-[#393B40]", children: "\u6700\u8FD1\u63D0\u4EA4\u6D88\u606F" }),
                  repo.commitHistory.map((msg, i) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setCommitMessage(msg);
                        setHistoryOpen(false);
                      },
                      className: "w-full px-2.5 py-1.5 text-left text-[11px] text-[#DFE1E5] hover:bg-[#2E436E] truncate cursor-pointer",
                      children: msg
                    },
                    i
                  ))
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "textarea",
            {
              value: commitMessage,
              onChange: (e) => setCommitMessage(e.target.value),
              onFocus: () => setCommitComposerFocused(true),
              onBlur: () => setCommitComposerFocused(false),
              onKeyDown: (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                  e.preventDefault();
                  void handleTriggerCommit(false);
                }
              },
              placeholder: "\u8F93\u5165 Commit Message (Ctrl+Enter \u63D0\u4EA4)...",
              rows: commitComposerFocused || commitMessage.includes("\n") ? 4 : 2,
              className: "w-full p-2 rounded bg-[#1E1F22] border border-[#393B40]/80 text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0] resize-none transition-colors"
            }
          ),
          (() => {
            const canCommit = (amendMode || repo.changes.length > 0) && (Boolean(commitMessage.trim()) || amendMode);
            const commitBtnLabel = amendMode ? selectionSummary.filesCount > 0 ? `Amend (+${selectionSummary.filesCount})` : "Amend" : selectionSummary.filesCount > 0 ? selectionSummary.hasPartial ? `Commit (${selectionSummary.filesCount} \u6587\u4EF6 \xB7 ${selectionSummary.hunksCount} \u5757)` : `Commit \u5DF2\u9009 (${selectionSummary.filesCount})` : repo.changes.length > 0 ? `\u5168\u9009\u5E76 Commit (${repo.changes.length})` : "Commit";
            return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "button",
                  {
                    type: "button",
                    disabled: !canCommit,
                    onClick: () => void handleTriggerCommit(false),
                    className: "flex-1 min-w-0 h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-45 text-xs font-medium text-white cursor-pointer truncate whitespace-nowrap",
                    children: commitBtnLabel
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                  "button",
                  {
                    type: "button",
                    disabled: !canCommit,
                    onClick: () => void handleTriggerCommit(true),
                    title: "\u63D0\u4EA4\u5E76\u7ACB\u5373\u63A8\u9001\u5230\u8FDC\u7AEF",
                    className: "h-7 px-2.5 rounded bg-[#1E1F22] hover:bg-[#323438] disabled:opacity-45 text-xs font-medium text-[#DFE1E5] flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap shrink-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Upload, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "& Push" })
                    ]
                  }
                )
              ] }),
              repo.changes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "text-[10px] text-[#6F737A] leading-tight", children: selectionSummary.filesCount > 0 ? "\u63D0\u4EA4\u65F6\u81EA\u52A8\u6309\u52FE\u9009\u7CBE\u51C6\u63D0\u4EA4\uFF0C\u672A\u52FE\u9009\u6539\u52A8\u4FDD\u7559\u5728\u5DE5\u4F5C\u533A" : amendMode ? "\u672A\u52FE\u9009\u65B0\u6587\u4EF6\u65F6\uFF0C\u5C06\u4EC5\u4FEE\u6539\u6700\u8FD1\u4E00\u6B21\u63D0\u4EA4\u8BF4\u660E" : "\u672A\u5355\u72EC\u52FE\u9009\u65F6\uFF0C\u70B9\u51FB\u5C06\u81EA\u52A8\u63D0\u4EA4\u5168\u90E8\u5DE5\u4F5C\u533A\u6539\u52A8" })
            ] });
          })()
        ] })
      ]
    }
  );
  const renderDiffPanel = () => {
    let fileIndex;
    let fileCount;
    let onPrevFile;
    let onNextFile;
    if (!commitDiffPreview && filteredChanges.length > 1 && activeWorkingFile) {
      const idx = filteredChanges.findIndex((f) => f.id === activeWorkingFile.id);
      if (idx >= 0) {
        fileIndex = idx;
        fileCount = filteredChanges.length;
        onPrevFile = () => {
          const next = filteredChanges[(idx - 1 + filteredChanges.length) % filteredChanges.length];
          if (next) setSelectedWorkingFileId(next.id);
        };
        onNextFile = () => {
          const next = filteredChanges[(idx + 1) % filteredChanges.length];
          if (next) setSelectedWorkingFileId(next.id);
        };
      }
    } else if (commitDiffPreview && commitDiffPreview.commit.files.length > 1) {
      const commitFiles = commitDiffPreview.commit.files;
      const idx = commitFiles.findIndex((f) => f.path === commitDiffPreview.file.path);
      if (idx >= 0) {
        fileIndex = idx;
        fileCount = commitFiles.length;
        const stepCommitFile = async (targetIdx) => {
          const nextFile = commitFiles[targetIdx];
          if (!nextFile) return;
          const commit = commitDiffPreview.commit;
          setCommitDiffPreview({ commit, file: nextFile });
          if (nextFile.hunks.length === 0 && onLoadCommitFileDiff) {
            const hunks = await onLoadCommitFileDiff(repo.id, commit.hash, nextFile.path);
            setCommitDiffPreview(
              (prev) => prev && prev.commit.hash === commit.hash && prev.file.path === nextFile.path ? { ...prev, file: { ...prev.file, hunks } } : prev
            );
          }
        };
        onPrevFile = () => {
          void stepCommitFile((idx - 1 + commitFiles.length) % commitFiles.length);
        };
        onNextFile = () => {
          void stepCommitFile((idx + 1) % commitFiles.length);
        };
      }
    }
    const activeWorkingFileCheckState = !commitDiffPreview && activeWorkingFile ? getFileCheckState(activeWorkingFile) : void 0;
    const activeWorkingExcludedHunks = !commitDiffPreview && activeWorkingFile && excludedHunksByPath[activeWorkingFile.path] ? new Set(excludedHunksByPath[activeWorkingFile.path]) : void 0;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      DiffViewer,
      {
        title: commitDiffPreview ? `\u63D0\u4EA4 ${commitDiffPreview.commit.shortHash}` : "\u5DE5\u4F5C\u533A\u5DEE\u5F02",
        file: commitDiffPreview ? commitDiffPreview.file : activeWorkingFile,
        isWorkingTree: !commitDiffPreview,
        fileIndex,
        fileCount,
        onPrevFile,
        onNextFile,
        fileCheckState: activeWorkingFileCheckState,
        onToggleFileCheck: (fileId) => {
          const target = repo.changes.find((c) => c.id === fileId);
          if (target) toggleCheckFile(target);
        },
        excludedHunkIds: activeWorkingExcludedHunks,
        onToggleHunkCheck: (fileId, hunkId) => {
          const target = repo.changes.find((c) => c.id === fileId);
          if (target) toggleHunkCheck(target, hunkId);
        },
        onRollbackHunk: (fileId, hunkId) => onRollbackHunk(repo.id, fileId, hunkId),
        onResolveConflict: (fileId, lines) => onResolveConflict(repo.id, fileId, lines),
        onOpenSourceFile: onOpenSourceFile ? (filePath, line) => {
          if (!commitDiffPreview && activeWorkingFile?.type === "D") {
            onOpenSourceFile(repo.id, filePath, { ref: "HEAD", forceModal: true, line });
            return;
          }
          onOpenSourceFile(repo.id, filePath, { line });
        } : void 0,
        onBack: isCompact ? () => setCompactSection(compactDiffReturnSection) : void 0,
        backLabel: compactDiffReturnSection === "log" ? "\u8FD4\u56DE Log" : compactDiffReturnSection === "stash" ? "\u8FD4\u56DE\u50A8\u85CF\u7BB1" : "\u8FD4\u56DE\u53D8\u66F4"
      }
    );
  };
  const renderToolTabContent = (tab) => {
    if (tab === "log") {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        GitLogTab,
        {
          repo,
          selectedCommitHash,
          onSelectCommit: async (hash) => setSelectedCommitHash(hash),
          onSelectCommitFile: async (commit, file) => {
            setCommitDiffPreview({ commit, file });
            openDiffSection("log");
            if (file.hunks.length === 0 && onLoadCommitFileDiff) {
              const hunks = await onLoadCommitFileDiff(repo.id, commit.hash, file.path);
              setCommitDiffPreview(
                (prev) => prev && prev.commit.hash === commit.hash && prev.file.path === file.path ? { ...prev, file: { ...prev.file, hunks } } : prev
              );
            }
          },
          onCheckoutBranch: (branchName, remoteBranch) => onCheckoutBranch(repo.id, branchName, remoteBranch),
          onCreateBranch: (name, fromHash) => onCreateBranch(repo.id, name, fromHash),
          onDeleteBranch: (branchName, force) => onDeleteBranch(repo.id, branchName, force),
          onMergeBranch: (source) => onMergeBranch(repo.id, source),
          onRebaseOntoBranch: (target) => onRebaseOntoBranch(repo.id, target),
          onCherryPick: (commit) => onCherryPick(repo.id, commit),
          onOpenInteractiveRebase: (baseCommit) => setRebaseTargetBase(baseCommit),
          onResetBranch: (commit, mode) => onResetBranch(repo.id, commit, mode),
          onRevertCommit: (commit) => onRevertCommit(repo.id, commit),
          onCreateTag: (hash, tagName) => onCreateTag(repo.id, hash, tagName),
          onEditCommitMessage: (commit, subject, body) => onEditCommitMessage(repo.id, commit, subject, body),
          onOpenPushModal: () => onOpenPushModal(repo.id),
          onLoadCommitDetails: (commit) => onLoadCommitDetails?.(repo.id, commit.hash),
          onOpenSourceFile: onOpenSourceFile ? (filePath, opts) => onOpenSourceFile(repo.id, filePath, opts) : void 0,
          onNotify,
          persistKey: `${effectivePersistKey}::log`
        }
      );
    }
    if (tab === "stash") {
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          className: `flex-1 flex min-h-0 bg-[#1E1F22] ${isCompact ? "flex-col divide-y divide-[#393B40]" : "flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#393B40]"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "div",
              {
                className: `bg-[#2B2D30] flex flex-col min-h-0 ${isCompact ? "w-full max-h-[52%]" : "w-full md:w-80 lg:w-96 max-h-[48%] md:max-h-none"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-2.5 border-b border-[#393B40] bg-[#26282E] space-y-2 shrink-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                        "input",
                        {
                          type: "text",
                          value: stashMessage,
                          onChange: (e) => setStashMessage(e.target.value),
                          onKeyDown: (e) => {
                            if (e.key === "Enter" && repo.changes.length > 0) {
                              e.preventDefault();
                              handleSubmitUnifiedStash({
                                message: stashMessage,
                                includeUntracked: stashUntracked,
                                asPatch: stashBoxAsPatch
                              });
                            }
                          },
                          placeholder: "\u50A8\u85CF\u8BF4\u660E\u5907\u6CE8\uFF08\u53EF\u9009\uFF09...",
                          className: "flex-1 min-w-0 h-7 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                        "button",
                        {
                          type: "button",
                          disabled: repo.changes.length === 0,
                          onClick: () => handleSubmitUnifiedStash({
                            message: stashMessage,
                            includeUntracked: stashUntracked,
                            asPatch: stashBoxAsPatch
                          }),
                          className: "h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-40 text-[11px] font-medium text-white whitespace-nowrap cursor-pointer shrink-0",
                          children: selectionSummary.filesCount > 0 ? `\u50A8\u85CF\u5DF2\u9009 (${selectionSummary.filesCount})` : "\u50A8\u85CF\u5168\u90E8"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#9DA0A8]", children: [
                      !stashBoxAsPatch && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer select-none", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                          "input",
                          {
                            type: "checkbox",
                            checked: stashUntracked,
                            onChange: (e) => setStashUntracked(e.target.checked),
                            className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u5305\u542B\u672A\u8FFD\u8E2A\u6587\u4EF6 (-u)" })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-1.5 cursor-pointer select-none", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                          "input",
                          {
                            type: "checkbox",
                            checked: stashBoxAsPatch,
                            onChange: (e) => setStashBoxAsPatch(e.target.checked),
                            className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u5B58\u4E3A\u79BB\u7EBF\u8865\u4E01" })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex-1 overflow-y-auto divide-y divide-[#323438]", children: unifiedStashItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "p-6 text-center text-xs text-[#6F737A]", children: "\u50A8\u85CF\u7BB1\u4E3A\u7A7A\u3002\u53EF\u5728\u5DE6\u4FA7\u53D8\u66F4\u9762\u677F\u70B9\u51FB\u300C\u50A8\u85CF\u300D\u6682\u5B58\u5F53\u524D\u6539\u52A8\u3002" }) : unifiedStashItems.map((item) => {
                    const isActive = activeUnifiedStash?.key === item.key;
                    if (item.kind === "stash") {
                      const st = item.stash;
                      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                        "div",
                        {
                          onClick: () => {
                            setSelectedStashKey(item.key);
                            if (st.files.length === 0) {
                              onLoadStashFiles?.(repo.id, st.index);
                            }
                          },
                          onContextMenu: (e) => {
                            setSelectedStashKey(item.key);
                            openContextMenu(
                              e,
                              [
                                {
                                  id: "stash-apply",
                                  label: "\u4FDD\u7559\u6062\u590D (Apply)",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                                  onSelect: () => onApplyStash(repo.id, st.id, false)
                                },
                                {
                                  id: "stash-pop",
                                  label: "\u6062\u590D\u5E76\u79FB\u51FA (Pop)",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Archive, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                                  onSelect: () => onApplyStash(repo.id, st.id, true)
                                },
                                {
                                  id: "stash-drop",
                                  label: "\u5220\u9664\u6B64\u50A8\u85CF (Drop)",
                                  icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Trash2, { className: "w-3.5 h-3.5 text-[#F75464]" }),
                                  danger: true,
                                  dividerBefore: true,
                                  onSelect: () => onDropStash(repo.id, st.id)
                                }
                              ],
                              `${st.ref}: ${st.message}`
                            );
                          },
                          className: `p-2.5 flex items-center justify-between gap-2 cursor-pointer ${isActive ? "bg-[#2E436E] text-white" : "hover:bg-[#2F3136]"}`,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "min-w-0", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[11px] text-[#E0A545] shrink-0", children: st.ref }),
                                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-xs font-medium truncate", children: st.message })
                              ] }),
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-[11px] font-mono text-[#9DA0A8] mt-0.5 truncate", children: [
                                st.branch,
                                " \xB7 ",
                                st.timestamp
                              ] })
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                "button",
                                {
                                  type: "button",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    onApplyStash(repo.id, st.id, false);
                                  },
                                  title: "\u5E94\u7528\u5230\u5DE5\u4F5C\u533A\u5E76\u4FDD\u7559\u6B64\u50A8\u85CF\u8BB0\u5F55 (git stash apply)",
                                  className: "px-2 py-1 rounded bg-[#1E1F22] hover:bg-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap",
                                  children: "\u4FDD\u7559\u6062\u590D"
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                "button",
                                {
                                  type: "button",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    onApplyStash(repo.id, st.id, true);
                                  },
                                  title: "\u6062\u590D\u5230\u5DE5\u4F5C\u533A\u5E76\u4ECE\u50A8\u85CF\u7BB1\u79FB\u51FA (git stash pop)",
                                  className: "px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer whitespace-nowrap",
                                  children: "\u6062\u590D"
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                                "button",
                                {
                                  type: "button",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    onDropStash(repo.id, st.id);
                                  },
                                  title: "\u5220\u9664\u6B64\u50A8\u85CF",
                                  className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer",
                                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Trash2, { className: "w-3.5 h-3.5" })
                                }
                              )
                            ] })
                          ]
                        },
                        item.key
                      );
                    }
                    const shelf = item.shelf;
                    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                      "div",
                      {
                        onClick: () => setSelectedStashKey(item.key),
                        onContextMenu: (e) => {
                          setSelectedStashKey(item.key);
                          openContextMenu(
                            e,
                            [
                              {
                                id: "shelf-apply-keep",
                                label: "\u4FDD\u7559\u6062\u590D\u5230\u5DE5\u4F5C\u533A",
                                icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Package, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                                onSelect: () => onUnshelve(repo.id, shelf.id, true)
                              },
                              {
                                id: "shelf-pop",
                                label: "\u6062\u590D\u5E76\u79FB\u51FA\u8865\u4E01",
                                icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Package, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                                onSelect: () => onUnshelve(repo.id, shelf.id, false)
                              },
                              {
                                id: "shelf-delete",
                                label: "\u5220\u9664\u79BB\u7EBF\u8865\u4E01",
                                icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Trash2, { className: "w-3.5 h-3.5 text-[#F75464]" }),
                                danger: true,
                                dividerBefore: true,
                                onSelect: () => onDeleteShelf(repo.id, shelf.id)
                              }
                            ],
                            shelf.title
                          );
                        },
                        className: `p-2.5 flex items-center justify-between gap-2 cursor-pointer ${isActive ? "bg-[#2E436E] text-white" : "hover:bg-[#2F3136]"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[11px] text-[#548AF7] shrink-0", children: "\u79BB\u7EBF\u8865\u4E01" }),
                              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-xs font-medium truncate", children: shelf.title })
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-[11px] font-mono text-[#9DA0A8] mt-0.5 truncate", children: [
                              shelf.files.length,
                              " \u4E2A\u6587\u4EF6 \xB7 \u57FA\u7EBF ",
                              shelf.baseCommit,
                              " \xB7",
                              " ",
                              shelf.timestamp
                            ] })
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onUnshelve(repo.id, shelf.id, true);
                                },
                                title: "\u5E94\u7528\u79BB\u7EBF\u8865\u4E01\u5230\u5DE5\u4F5C\u533A\u5E76\u4FDD\u7559\u526F\u672C",
                                className: "px-2 py-1 rounded bg-[#1E1F22] hover:bg-[#393B40] text-[11px] text-[#DFE1E5] cursor-pointer whitespace-nowrap",
                                children: "\u4FDD\u7559\u6062\u590D"
                              }
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onUnshelve(repo.id, shelf.id, false);
                                },
                                title: "\u6062\u590D\u5230\u5DE5\u4F5C\u533A\u5E76\u79FB\u9664\u6B64\u8865\u4E01",
                                className: "px-2 py-1 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] text-white cursor-pointer whitespace-nowrap",
                                children: "\u6062\u590D"
                              }
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onDeleteShelf(repo.id, shelf.id);
                                },
                                title: "\u5220\u9664\u6B64\u79BB\u7EBF\u8865\u4E01",
                                className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] cursor-pointer",
                                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Trash2, { className: "w-3.5 h-3.5" })
                              }
                            )
                          ] })
                        ]
                      },
                      item.key
                    );
                  }) })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex-1 p-4 overflow-y-auto", children: !activeUnifiedStash ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "text-xs text-[#6F737A]", children: "\u9009\u62E9\u4E00\u6761\u50A8\u85CF\u8BB0\u5F55\u4EE5\u9884\u89C8\u53D8\u66F4\u6587\u4EF6\u5E76\u67E5\u770B Diff" }) : activeUnifiedStash.kind === "stash" ? (() => {
              const activeStash = activeUnifiedStash.stash;
              return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-xs font-semibold text-[#DFE1E5] truncate", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[#E0A545] mr-1.5", children: activeStash.ref }),
                    activeStash.message
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[11px] font-mono text-[#6F737A] shrink-0", children: [
                    activeStash.branch,
                    " \xB7 ",
                    activeStash.timestamp
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "border border-[#393B40] rounded divide-y divide-[#323438]", children: activeStash.files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "px-3 py-4 text-xs text-[#6F737A] text-center", children: "\u6B63\u5728\u52A0\u8F7D\u50A8\u85CF\u6587\u4EF6\u5217\u8868\u6216\u8BE5\u50A8\u85CF\u65E0\u6587\u4EF6\u53D8\u66F4..." }) : activeStash.files.map((f) => {
                  const openStashFileDiff = async () => {
                    const stashCommit = {
                      hash: activeStash.ref,
                      shortHash: activeStash.ref,
                      parents: [],
                      author: "Git Stash",
                      email: "",
                      timestamp: activeStash.timestamp,
                      subject: activeStash.message,
                      refs: [],
                      files: []
                    };
                    setCommitDiffPreview({ commit: stashCommit, file: f });
                    openDiffSection("stash");
                    if (f.hunks.length === 0 && onLoadStashFileDiff) {
                      const hunks = await onLoadStashFileDiff(
                        repo.id,
                        activeStash.index,
                        f.path
                      );
                      setCommitDiffPreview(
                        (prev) => prev && prev.commit.hash === stashCommit.hash && prev.file.path === f.path ? { ...prev, file: { ...prev.file, hunks } } : prev
                      );
                    }
                  };
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                    "div",
                    {
                      onClick: () => void openStashFileDiff(),
                      onContextMenu: (e) => {
                        openContextMenu(
                          e,
                          [
                            {
                              id: "stash-file-diff",
                              label: "\u9884\u89C8\u50A8\u85CF Diff",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileDiff, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              onSelect: () => void openStashFileDiff()
                            },
                            {
                              id: "stash-file-source",
                              label: "\u67E5\u770B\u5F53\u524D\u6E90\u6587\u4EF6 (DSH)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                              onSelect: () => onOpenSourceFile?.(repo.id, f.path)
                            },
                            {
                              id: "stash-file-copy",
                              label: "\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              dividerBefore: true,
                              onSelect: () => {
                                void copyTextToClipboard(f.path).then((ok) => {
                                  if (ok) onNotify?.(`\u5DF2\u590D\u5236\u8DEF\u5F84\uFF1A${f.path}`);
                                });
                              }
                            }
                          ],
                          f.path
                        );
                      },
                      className: "px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[#548AF7] truncate", children: f.path }),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-mono text-[11px] text-[#868A91] tabular-nums", children: [
                            "+",
                            f.additions,
                            " -",
                            f.deletions
                          ] }),
                          onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                            "button",
                            {
                              type: "button",
                              onClick: (e) => {
                                e.stopPropagation();
                                onOpenSourceFile(repo.id, f.path);
                              },
                              title: "\u67E5\u770B\u6E90\u6587\u4EF6",
                              className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer",
                              children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    },
                    f.path
                  );
                }) })
              ] });
            })() : (() => {
              const activeShelf = activeUnifiedStash.shelf;
              return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-xs font-semibold text-[#DFE1E5] truncate", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[#548AF7] mr-1.5", children: "\u79BB\u7EBF\u8865\u4E01" }),
                    activeShelf.title
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[11px] font-mono text-[#6F737A] shrink-0", children: [
                    "\u57FA\u7EBF ",
                    activeShelf.baseCommit,
                    " \xB7 ",
                    activeShelf.timestamp
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "border border-[#393B40] rounded divide-y divide-[#323438]", children: activeShelf.files.map((f) => {
                  const openShelfFileDiff = async () => {
                    const shelfCommit = {
                      hash: activeShelf.baseCommit,
                      shortHash: activeShelf.baseCommit,
                      parents: [],
                      author: "\u79BB\u7EBF\u8865\u4E01",
                      email: "",
                      timestamp: activeShelf.timestamp,
                      subject: activeShelf.title,
                      refs: [],
                      files: []
                    };
                    setCommitDiffPreview({ commit: shelfCommit, file: f });
                    openDiffSection("stash");
                    if (f.hunks.length === 0 && onLoadShelfFileDiff) {
                      const hunks = await onLoadShelfFileDiff(
                        repo.id,
                        activeShelf.id,
                        f.path
                      );
                      setCommitDiffPreview(
                        (prev) => prev && prev.commit.hash === shelfCommit.hash && prev.file.path === f.path ? { ...prev, file: { ...prev.file, hunks } } : prev
                      );
                    }
                  };
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                    "div",
                    {
                      onClick: () => void openShelfFileDiff(),
                      onContextMenu: (e) => {
                        openContextMenu(
                          e,
                          [
                            {
                              id: "shelf-diff",
                              label: "\u9884\u89C8\u8865\u4E01 Diff",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileDiff, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              onSelect: () => void openShelfFileDiff()
                            },
                            {
                              id: "shelf-source",
                              label: "\u67E5\u770B\u5F53\u524D\u6E90\u6587\u4EF6 (DSH)",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                              onSelect: () => onOpenSourceFile?.(repo.id, f.path)
                            },
                            {
                              id: "shelf-copy",
                              label: "\u590D\u5236\u6587\u4EF6\u8DEF\u5F84",
                              icon: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Copy, { className: "w-3.5 h-3.5 text-[#9DA0A8]" }),
                              dividerBefore: true,
                              onSelect: () => {
                                void copyTextToClipboard(f.path).then((ok) => {
                                  if (ok) onNotify?.(`\u5DF2\u590D\u5236\u8DEF\u5F84\uFF1A${f.path}`);
                                });
                              }
                            }
                          ],
                          f.path
                        );
                      },
                      className: "px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-mono text-[#548AF7] truncate", children: f.path }),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-mono text-[11px] text-[#868A91] tabular-nums", children: [
                            "+",
                            f.additions,
                            " -",
                            f.deletions
                          ] }),
                          onOpenSourceFile && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                            "button",
                            {
                              type: "button",
                              onClick: (e) => {
                                e.stopPropagation();
                                onOpenSourceFile(repo.id, f.path);
                              },
                              title: "\u67E5\u770B\u6E90\u6587\u4EF6",
                              className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#548AF7] cursor-pointer",
                              children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FileCode2, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    },
                    f.id
                  );
                }) })
              ] });
            })() })
          ]
        }
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex-1 overflow-y-auto bg-[#1E1F22] p-3 font-mono text-[12px] space-y-2.5", children: repoConsoleLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "text-[#6F737A] text-xs", children: "\u6682\u65E0 Git CLI \u6267\u884C\u65E5\u5FD7" }) : repoConsoleLogs.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "div",
      {
        className: "border border-[#323438] rounded bg-[#26282E] p-2.5 space-y-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 text-[11px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-[#548AF7] break-all", children: [
              "[",
              entry.timestamp,
              "] ",
              entry.cwd,
              "> ",
              entry.command
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "span",
              {
                className: `tabular-nums shrink-0 ${entry.exitCode === 0 ? "text-[#57965C]" : "text-[#F75464]"}`,
                children: [
                  "exit ",
                  entry.exitCode,
                  " \xB7 ",
                  entry.durationMs,
                  "ms"
                ]
              }
            )
          ] }),
          entry.output && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("pre", { className: "text-[11px] text-[#9DA0A8] whitespace-pre-wrap break-words", children: entry.output })
        ]
      },
      entry.id
    )) });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { ref: containerRef, className: "flex-1 flex flex-col min-h-0 bg-[#1E1F22]", children: [
    inProgressState && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-4 py-2 bg-[#48272B]/70 border-b border-[#F75464]/40 flex flex-wrap items-center justify-between gap-3 shrink-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2 text-xs text-[#DFE1E5]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TriangleAlert, { className: "w-4 h-4 text-[#F75464] shrink-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: unresolvedConflicts.length > 0 ? `${inProgressLabel}\u8FDB\u884C\u4E2D\uFF1A\u68C0\u6D4B\u5230 ${unresolvedConflicts.length} \u4E2A\u672A\u89E3\u51B3\u5408\u5E76\u51B2\u7A81\uFF0C\u8BF7\u5728 Diff \u533A\u57DF\u4F7F\u7528\u4E09\u65B9\u5408\u5E76\u5668\u5904\u7406\u3002` : `${inProgressLabel}\u72B6\u6001\u5C31\u7EEA\uFF1A\u6240\u6709\u51B2\u7A81\u5DF2\u89E3\u51B3\uFF0C\u53EF\u7EE7\u7EED\u5B8C\u6210\u6216\u4E2D\u6B62\u64CD\u4F5C\u3002` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
        unresolvedConflicts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            type: "button",
            onClick: () => {
              setCommitDiffPreview(null);
              setSelectedWorkingFileId(unresolvedConflicts[0].id);
              openDiffSection("commit");
            },
            className: "h-7 px-3 rounded bg-[#F75464] hover:bg-[#ff6978] text-xs font-medium text-white cursor-pointer",
            children: "\u5B9A\u4F4D\u51B2\u7A81\u6587\u4EF6"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => onCompleteMergeOrRebase(repo.id),
            className: "h-7 px-3 rounded bg-[#57965C] hover:bg-[#66ad6c] text-xs font-medium text-white flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Check, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u5B8C\u6210\u5E76\u7EE7\u7EED" })
            ]
          }
        ),
        onAbortMergeOrRebase && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => onAbortMergeOrRebase(repo.id),
            className: "h-7 px-2.5 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#F75464]/40 text-xs text-[#F75464] flex items-center gap-1 cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(CircleX, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u4E2D\u6B62 (Abort)" })
            ]
          }
        )
      ] })
    ] }),
    isCompact ? (
      /* Compact DSH Right-Sidebar Layout: Single-Row Underline Navigation (5 Tabs) */
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1 flex flex-col min-h-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "px-2 h-8 border-b border-[#393B40] bg-[#26282E] flex items-center gap-0.5 overflow-x-auto shrink-0", children: [
          {
            id: "commit",
            label: `\u53D8\u66F4 (${repo.changes.length})`,
            icon: GitCommitHorizontal
          },
          { id: "diff", label: "Diff", icon: FileDiff },
          { id: "log", label: `Log (${repo.commits.length})`, icon: Layers },
          { id: "stash", label: `\u50A8\u85CF\u7BB1 (${totalStashCount})`, icon: Archive },
          { id: "console", label: "Console", icon: Terminal }
        ].map((sec) => {
          const Icon2 = sec.icon;
          const active = compactSection === sec.id;
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => setCompactSection(sec.id),
              className: `h-8 px-2 text-[11px] font-medium flex items-center gap-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${active ? "border-[#3574F0] text-white" : "border-transparent text-[#868A91] hover:text-[#DFE1E5]"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { className: "w-3 h-3 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: sec.label })
              ]
            },
            sec.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1 flex flex-col min-h-0", children: [
          compactSection === "commit" && renderCommitPanel(),
          compactSection === "diff" && renderDiffPanel(),
          (compactSection === "log" || compactSection === "stash" || compactSection === "console") && renderToolTabContent(compactSection)
        ] })
      ] })
    ) : (
      /* Wide Desktop IDE Split with Draggable Splitters */
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1 flex flex-row min-h-0", children: [
        commitSidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          renderCommitPanel(),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "div",
            {
              onMouseDown: handleStartSidebarResize,
              title: "\u62D6\u62FD\u8C03\u8282 Commit \u9762\u677F\u5BBD\u5EA6",
              className: "w-1 bg-[#393B40] hover:bg-[#3574F0] cursor-col-resize shrink-0 transition-colors"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { ref: rightColumnRef, className: "flex-1 flex flex-col min-w-0 min-h-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "div",
            {
              style: { height: `${diffPanePercent}%` },
              className: "min-h-[140px] flex flex-col shrink-0",
              children: renderDiffPanel()
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "div",
            {
              onMouseDown: handleStartDiffResize,
              title: "\u62D6\u62FD\u8C03\u8282 Diff \u5BF9\u6BD4\u533A\u57DF\u9AD8\u5EA6",
              className: "h-1 bg-[#393B40] hover:bg-[#3574F0] cursor-row-resize shrink-0 transition-colors"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1 flex flex-col min-h-0 bg-[#2B2D30]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-3 h-8 border-b border-[#393B40] bg-[#26282E] flex items-center justify-between gap-2 shrink-0 overflow-x-auto", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
                !commitSidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setCommitSidebarOpen(true),
                    title: "\u5C55\u5F00 Commit \u9762\u677F",
                    className: "h-6 px-2 mr-1 rounded hover:bg-[#323438] text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(PanelLeft, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
                        "\u53D8\u66F4 (",
                        selectionSummary.filesCount > 0 ? `\u9009 ${selectionSummary.filesCount}/${repo.changes.length}` : repo.changes.length,
                        ")"
                      ] })
                    ]
                  }
                ),
                [
                  { id: "log", label: "Log", icon: Layers },
                  {
                    id: "stash",
                    label: `\u50A8\u85CF\u7BB1 (${totalStashCount})`,
                    icon: Archive
                  },
                  {
                    id: "console",
                    label: `Console (${repoConsoleLogs.length})`,
                    icon: Terminal
                  }
                ].map((tab) => {
                  const Icon2 = tab.icon;
                  const active = bottomTab === tab.id;
                  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => setBottomTab(tab.id),
                      className: `h-8 px-2.5 text-xs font-medium flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${active ? "border-[#3574F0] text-white" : "border-transparent text-[#868A91] hover:text-[#DFE1E5]"}`,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: tab.label })
                      ]
                    },
                    tab.id
                  );
                })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "text-[11px] font-mono text-[#6F737A] truncate max-w-[360px] hidden md:block", children: repo.remoteUrl })
            ] }),
            renderToolTabContent(bottomTab)
          ] })
        ] })
      ] })
    ),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      InteractiveRebaseModal,
      {
        isOpen: !!rebaseTargetBase,
        repoName: repo.name,
        baseCommit: rebaseTargetBase,
        commitsToRebase: commitsAboveRebaseBase,
        onClose: () => setRebaseTargetBase(null),
        onExecuteRebase: (items) => {
          if (rebaseTargetBase) {
            onExecuteInteractiveRebase(repo.id, rebaseTargetBase.hash, items);
          }
          setRebaseTargetBase(null);
        }
      }
    )
  ] });
};

// src/components/SourceFilePreviewModal.tsx
var import_react11 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
var SourceFilePreviewModal = ({
  bridge,
  isOpen,
  repoId,
  repoName,
  filePath,
  refHash,
  highlightLine,
  onClose
}) => {
  const [loading, setLoading] = (0, import_react11.useState)(false);
  const [error, setError] = (0, import_react11.useState)(null);
  const [fileData, setFileData] = (0, import_react11.useState)(null);
  const [activeRef, setActiveRef] = (0, import_react11.useState)(refHash);
  const [copied, setCopied] = (0, import_react11.useState)(null);
  const targetLineRef = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => {
    setActiveRef(refHash);
  }, [refHash, filePath, repoId, isOpen]);
  (0, import_react11.useEffect)(() => {
    if (!isOpen || !repoId || !filePath) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setFileData(null);
    bridge.readRepoFile(repoId, filePath, activeRef).then((res) => {
      if (!cancelled) setFileData(res);
    }).catch((err) => {
      if (!cancelled) setError(err.message || "\u8BFB\u53D6\u6E90\u6587\u4EF6\u5931\u8D25");
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [bridge, isOpen, repoId, filePath, activeRef]);
  (0, import_react11.useEffect)(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);
  (0, import_react11.useEffect)(() => {
    if (fileData && highlightLine && targetLineRef.current) {
      targetLineRef.current.scrollIntoView({ block: "center", behavior: "auto" });
    }
  }, [fileData, highlightLine]);
  if (!isOpen || !filePath) return null;
  const lines = fileData?.content ? fileData.content.split(/\r?\n/) : [];
  const handleCopy = async (kind, text) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(kind);
      setTimeout(() => setCopied((prev) => prev === kind ? null : prev), 1600);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "div",
    {
      className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-5",
      onClick: onClose,
      children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          className: "w-full max-w-5xl h-[84vh] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl flex flex-col overflow-hidden",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "px-4 py-2.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(FileCode2, { className: "w-4 h-4 text-[#548AF7] shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-xs font-medium text-[#9DA0A8] shrink-0", children: repoName }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-[#4E5157] shrink-0", children: "/" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "span",
                  {
                    className: "text-xs font-mono font-semibold text-[#DFE1E5] truncate",
                    title: fileData?.absPath || filePath,
                    children: filePath
                  }
                ),
                activeRef && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-[#2E436E] border border-[#3574F0] text-[10px] font-mono text-white shrink-0", children: [
                  "@",
                  activeRef.slice(0, 8)
                ] }),
                fileData?.exists && !fileData.isBinary && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "text-[11px] font-mono text-[#868A91] shrink-0", children: [
                  fileData.lineCount,
                  " \u884C \xB7 ",
                  formatBytes(fileData.size)
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => void handleCopy("path", fileData?.absPath || filePath),
                    className: "h-7 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer",
                    children: [
                      copied === "path" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Check, { className: "w-3 h-3 text-[#57965C]" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Copy, { className: "w-3 h-3 text-[#868A91]" }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "\u590D\u5236\u8DEF\u5F84" })
                    ]
                  }
                ),
                fileData?.exists && !fileData.isBinary && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => void handleCopy("content", fileData.content),
                    className: "h-7 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer",
                    children: [
                      copied === "content" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Check, { className: "w-3 h-3 text-[#57965C]" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Copy, { className: "w-3 h-3 text-[#868A91]" }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "\u590D\u5236\u6E90\u7801" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer",
                    title: "\u5173\u95ED (Esc)",
                    children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(X, { className: "w-4 h-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex-1 overflow-auto bg-[#1E1F22] font-mono text-[12px] leading-5", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "h-full flex items-center justify-center gap-2 text-xs font-sans text-[#9DA0A8]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LoaderCircle, { className: "w-4 h-4 text-[#3574F0] animate-spin" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "\u6B63\u5728\u8BFB\u53D6\u6E90\u6587\u4EF6..." })
            ] }) : error ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "h-full flex flex-col items-center justify-center gap-2 p-6 text-xs font-sans text-[#F75464]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CircleAlert, { className: "w-5 h-5" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: error })
            ] }) : !fileData?.exists ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "h-full flex flex-col items-center justify-center gap-3 p-6 text-xs font-sans text-[#9DA0A8]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CircleAlert, { className: "w-5 h-5 text-[#E0A545]" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { children: activeRef ? `\u8BE5\u6587\u4EF6\u5728\u63D0\u4EA4 ${activeRef.slice(0, 8)} \u4E2D\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u5220\u9664\u3002` : "\u8BE5\u6587\u4EF6\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u5DF2\u5220\u9664\u6216\u4E0D\u5B58\u5728\u3002" }),
              !activeRef && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveRef("HEAD"),
                  className: "h-7 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white text-xs cursor-pointer",
                  children: "\u67E5\u770B HEAD \u7248\u672C\u6E90\u7801"
                }
              )
            ] }) : fileData.isBinary ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "h-full flex flex-col items-center justify-center gap-2 p-6 text-xs font-sans text-[#9DA0A8]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(FileCode2, { className: "w-5 h-5 text-[#868A91]" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
                "\u8BE5\u6587\u4EF6\u4E3A\u4E8C\u8FDB\u5236\u6587\u4EF6 (",
                formatBytes(fileData.size),
                ")\uFF0C\u65E0\u6CD5\u4EE5\u7EAF\u6587\u672C\u9884\u89C8\u3002"
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "py-2", children: [
              fileData.truncated && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "mx-3 mb-2 px-3 py-1.5 rounded bg-[#3A311D]/60 border border-[#E0A545]/40 text-[11px] font-sans text-[#E0A545]", children: [
                "\u6587\u4EF6\u8F83\u5927 (",
                formatBytes(fileData.size),
                ")\uFF0C\u5F53\u524D\u4EC5\u9884\u89C8\u524D 2MB \u5185\u5BB9\u3002"
              ] }),
              lines.map((line, i) => {
                const lineNum = i + 1;
                const isTarget = highlightLine === lineNum;
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "div",
                  {
                    ref: isTarget ? targetLineRef : void 0,
                    className: `flex ${isTarget ? "bg-[#2E436E]/65" : "hover:bg-[#26282E]"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "w-12 text-right pr-3 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#2F3136]", children: lineNum }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "px-3 text-[#DFE1E5] whitespace-pre", children: line })
                    ]
                  },
                  i
                );
              })
            ] }) })
          ]
        }
      )
    }
  );
};

// src/components/TopBar.tsx
var import_react12 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var TopBar = ({
  workspaces,
  activeWorkspace,
  activeRepo,
  sessionScoped = false,
  autoSyncEnabled,
  syncIntervalSec,
  isSyncing,
  busyAction = null,
  onSelectWorkspace,
  onSelectRepo,
  onCheckoutBranch,
  onOpenBindModal,
  onDeleteWorkspace,
  onBackToBoard,
  onToggleAutoSync,
  onChangeSyncInterval,
  onManualSyncAll,
  onOpenBatchPull,
  onRepoQuickPull,
  onRepoQuickPush
}) => {
  const [openMenu, setOpenMenu] = (0, import_react12.useState)(null);
  const [searchQuery, setSearchQuery] = (0, import_react12.useState)("");
  const headerRef = (0, import_react12.useRef)(null);
  (0, import_react12.useEffect)(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e) => {
      if (!sessionScoped && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchQuery("");
        setOpenMenu((prev) => prev === "workspace" ? null : "workspace");
      }
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sessionScoped]);
  const toggleMenu = (target) => {
    setSearchQuery("");
    setOpenMenu((prev) => prev === target ? null : target);
  };
  const filteredWorkspaces = (0, import_react12.useMemo)(
    () => workspaces.filter(
      (ws) => ws.name.toLowerCase().includes(searchQuery.toLowerCase()) || ws.rootPath.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [workspaces, searchQuery]
  );
  const filteredRepos = (0, import_react12.useMemo)(() => {
    if (!activeWorkspace) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeWorkspace.repos;
    return activeWorkspace.repos.filter(
      (r) => r.name.toLowerCase().includes(q) || r.currentBranch.toLowerCase().includes(q)
    );
  }, [activeWorkspace, searchQuery]);
  const filteredBranches = (0, import_react12.useMemo)(() => {
    if (!activeRepo) return { local: [], remote: [] };
    const q = searchQuery.trim().toLowerCase();
    const local = activeRepo.branches.filter(
      (b) => b.kind === "local" && (!q || b.name.toLowerCase().includes(q))
    );
    const remote = activeRepo.branches.filter(
      (b) => b.kind === "remote" && (!q || b.name.toLowerCase().includes(q))
    );
    return { local, remote };
  }, [activeRepo, searchQuery]);
  const canShowBoardReturn = Boolean(activeRepo) && (!sessionScoped || (activeWorkspace?.repos.length ?? 0) > 1);
  const canSwitchRepos = Boolean(activeRepo) && Boolean(onSelectRepo) && (activeWorkspace?.repos.length ?? 0) > 1;
  const isPullingActive = Boolean(activeRepo) && busyAction?.repoId === activeRepo?.id && busyAction?.kind === "pull";
  const isCheckingOutActive = Boolean(activeRepo) && busyAction?.repoId === activeRepo?.id && busyAction?.kind === "checkout";
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    "header",
    {
      ref: headerRef,
      className: "h-10 bg-[#26282E] border-b border-[#393B40] px-2.5 sm:px-3 flex items-center justify-between gap-2 shrink-0 select-none z-30",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-1.5 min-w-0 flex-1", children: [
          !sessionScoped && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                onClick: canShowBoardReturn ? onBackToBoard : void 0,
                className: `hidden md:inline text-xs font-semibold tracking-tight text-[#DFE1E5] whitespace-nowrap shrink-0 transition-colors ${canShowBoardReturn ? "hover:text-white cursor-pointer" : "cursor-default"}`,
                children: "DSH Git Workbench"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hidden md:inline text-[#4E5157] shrink-0", "aria-hidden": "true", children: "/" })
          ] }),
          !activeRepo ? sessionScoped ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "div",
            {
              className: "h-7 px-2 rounded flex items-center gap-1.5 text-xs font-medium text-[#DFE1E5] min-w-0",
              title: activeWorkspace ? `\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A (\u968F\u4F1A\u8BDD\u81EA\u52A8\u5207\u6362): ${activeWorkspace.rootPath}` : "\u6B63\u5728\u8BC6\u522B\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A...",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FolderGit2, { className: "w-3.5 h-3.5 text-[#548AF7] shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "truncate font-semibold", children: activeWorkspace ? activeWorkspace.name : "\u8BC6\u522B\u4F1A\u8BDD\u76EE\u5F55\u4E2D..." }),
                activeWorkspace && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#868A91] font-mono tabular-nums text-[11px] shrink-0", children: [
                  "\xB7 ",
                  activeWorkspace.repos.length,
                  " \u4ED3\u5E93"
                ] })
              ]
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => toggleMenu("workspace"),
                className: "h-7 px-2 rounded hover:bg-[#323438] flex items-center gap-1.5 text-xs font-medium text-[#DFE1E5] transition-colors whitespace-nowrap max-w-full cursor-pointer",
                title: activeWorkspace ? `\u5F53\u524D\u5DE5\u4F5C\u533A: ${activeWorkspace.rootPath} (Ctrl+K \u5207\u6362)` : "\u70B9\u51FB\u7ED1\u5B9A\u672C\u5730 Git \u5DE5\u4F5C\u533A (Ctrl+K)",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FolderGit2, { className: "w-3.5 h-3.5 text-[#548AF7] shrink-0" }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "max-w-[160px] sm:max-w-[220px] truncate", children: activeWorkspace ? activeWorkspace.name : "\u672A\u7ED1\u5B9A\u5DE5\u4F5C\u533A" }),
                  activeWorkspace && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#868A91] font-mono tabular-nums text-[11px] shrink-0", children: [
                    "(",
                    activeWorkspace.repos.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" })
                ]
              }
            ),
            openMenu === "workspace" && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "absolute left-0 top-9 w-[340px] sm:w-[380px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Search, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    type: "text",
                    value: searchQuery,
                    onChange: (e) => setSearchQuery(e.target.value),
                    placeholder: "\u68C0\u7D22\u5DE5\u4F5C\u533A\u540D\u79F0\u6216\u672C\u5730\u8DEF\u5F84...",
                    autoFocus: true,
                    className: "w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "text-[10px] font-mono text-[#6F737A] shrink-0", children: "Ctrl+K" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "max-h-64 overflow-y-auto py-1", children: filteredWorkspaces.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "px-3 py-4 text-xs text-[#868A91] text-center", children: workspaces.length === 0 ? "\u5C1A\u672A\u7ED1\u5B9A\u4EFB\u4F55\u672C\u5730\u5DE5\u4F5C\u533A" : "\u672A\u627E\u5230\u5339\u914D\u7684\u5DE5\u4F5C\u533A" }) : filteredWorkspaces.map((ws) => {
                const isActive = activeWorkspace?.id === ws.id;
                return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                  "div",
                  {
                    className: `group flex items-center justify-between px-3 py-2 text-xs cursor-pointer transition-colors ${isActive ? "bg-[#2E436E] text-white" : "text-[#DFE1E5] hover:bg-[#323438]"}`,
                    onClick: () => {
                      onSelectWorkspace(ws.id);
                      setOpenMenu(null);
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "min-w-0 pr-2", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "font-medium truncate", children: ws.name }),
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[11px] font-mono tabular-nums text-[#9DA0A8]", children: [
                            ws.repos.length,
                            " repos"
                          ] })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "text-[11px] font-mono text-[#868A91] truncate mt-0.5", children: ws.rootPath })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: (e) => {
                            e.stopPropagation();
                            onDeleteWorkspace(ws.id);
                          },
                          title: "\u89E3\u7ED1\u5DE5\u4F5C\u533A",
                          className: "opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-[#F75464] transition-opacity shrink-0",
                          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Trash2, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ]
                  },
                  ws.id
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "p-2 border-t border-[#393B40] bg-[#26282E]", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setOpenMenu(null);
                    onOpenBindModal();
                  },
                  className: "w-full h-8 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FolderPlus, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "\u7ED1\u5B9A\u65B0\u7684\u672C\u5730\u5DE5\u4F5C\u533A" })
                  ]
                }
              ) })
            ] })
          ] }) : (
            /* Single-Repo Contextual Breadcrumb: Back + Direct Repo Switcher + Direct Branch Switcher */
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-1 min-w-0 flex-1", children: [
              canShowBoardReturn && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: onBackToBoard,
                  title: "\u8FD4\u56DE\u591A\u4ED3\u5E93\u770B\u677F",
                  className: "h-7 px-1.5 rounded hover:bg-[#323438] text-xs text-[#9DA0A8] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hidden sm:inline", children: "\u770B\u677F" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: canSwitchRepos ? () => toggleMenu("repo") : void 0,
                    title: canSwitchRepos ? `${activeRepo.path}\uFF08\u70B9\u51FB\u5FEB\u901F\u5207\u6362\u540C\u5DE5\u4F5C\u533A\u5176\u4ED6\u4ED3\u5E93\uFF09` : activeRepo.path,
                    className: `h-7 px-1.5 rounded flex items-center gap-1 text-xs font-semibold text-white min-w-0 max-w-[140px] sm:max-w-[200px] transition-colors ${canSwitchRepos ? "hover:bg-[#323438] cursor-pointer" : "cursor-default"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FolderGit2, { className: "w-3.5 h-3.5 text-[#548AF7] shrink-0" }),
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "truncate", children: activeRepo.name }),
                      canSwitchRepos && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChevronDown, { className: "w-3 h-3 text-[#868A91] shrink-0" })
                    ]
                  }
                ),
                openMenu === "repo" && canSwitchRepos && activeWorkspace && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "absolute left-0 top-9 w-[290px] sm:w-[320px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Search, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "input",
                      {
                        type: "text",
                        value: searchQuery,
                        onChange: (e) => setSearchQuery(e.target.value),
                        placeholder: "\u5FEB\u901F\u5207\u6362\u5DE5\u4F5C\u533A\u4ED3\u5E93...",
                        autoFocus: true,
                        className: "w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "max-h-64 overflow-y-auto py-1", children: filteredRepos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "px-3 py-3 text-xs text-[#868A91] text-center", children: "\u65E0\u5339\u914D\u4ED3\u5E93" }) : filteredRepos.map((repoItem) => {
                    const isCurrent = repoItem.id === activeRepo.id;
                    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          onSelectRepo?.(repoItem.id);
                          setOpenMenu(null);
                        },
                        className: `w-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${isCurrent ? "bg-[#2E436E] text-white" : "text-[#DFE1E5] hover:bg-[#323438]"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "min-w-0 flex items-center gap-2", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                              Check,
                              {
                                className: `w-3.5 h-3.5 shrink-0 ${isCurrent ? "text-white opacity-100" : "opacity-0"}`
                              }
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "min-w-0", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "font-medium truncate", children: repoItem.name }),
                              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "text-[11px] font-mono text-[#9DA0A8] truncate", children: repoItem.currentBranch })
                            ] })
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-1.5 text-[11px] font-mono tabular-nums shrink-0", children: [
                            repoItem.changes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#548AF7]", children: [
                              repoItem.changes.length,
                              "\u0394"
                            ] }),
                            repoItem.behind > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#E0A545]", children: [
                              "\u2193",
                              repoItem.behind
                            ] }),
                            repoItem.ahead > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#57965C]", children: [
                              "\u2191",
                              repoItem.ahead
                            ] })
                          ] })
                        ]
                      },
                      repoItem.id
                    );
                  }) })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "text-[#4E5157] shrink-0", "aria-hidden": "true", children: "/" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                  "button",
                  {
                    type: "button",
                    disabled: isCheckingOutActive,
                    onClick: onCheckoutBranch ? () => toggleMenu("branch") : void 0,
                    title: `\u5F53\u524D\u5206\u652F ${activeRepo.currentBranch}${onCheckoutBranch ? "\uFF08\u70B9\u51FB\u5FEB\u901F\u5207\u6362\u5206\u652F\uFF09" : ""}`,
                    className: `h-7 px-1.5 rounded flex items-center gap-1 text-xs font-mono text-[#548AF7] min-w-0 max-w-[140px] sm:max-w-[200px] transition-colors ${onCheckoutBranch ? "hover:bg-[#323438] cursor-pointer" : "cursor-default"}`,
                    children: [
                      isCheckingOutActive ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(GitBranch, { className: "w-3.5 h-3.5 shrink-0" }),
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "truncate", children: activeRepo.currentBranch }),
                      onCheckoutBranch && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChevronDown, { className: "w-3 h-3 text-[#868A91] shrink-0" })
                    ]
                  }
                ),
                openMenu === "branch" && onCheckoutBranch && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "absolute left-0 top-9 w-[280px] sm:w-[310px] max-w-[calc(100vw-24px)] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden z-50", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "p-2 border-b border-[#393B40] flex items-center gap-2 bg-[#26282E]", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Search, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "input",
                      {
                        type: "text",
                        value: searchQuery,
                        onChange: (e) => setSearchQuery(e.target.value),
                        placeholder: "\u7B5B\u9009\u672C\u5730\u6216\u8FDC\u7A0B\u5206\u652F...",
                        autoFocus: true,
                        className: "w-full bg-transparent text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "max-h-72 overflow-y-auto py-1", children: [
                    filteredBranches.local.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "px-3 py-1 text-[10px] font-medium text-[#868A91]", children: [
                        "\u672C\u5730\u5206\u652F (",
                        filteredBranches.local.length,
                        ")"
                      ] }),
                      filteredBranches.local.map((b) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setOpenMenu(null);
                            if (!b.isCurrent) {
                              onCheckoutBranch(activeRepo.id, b.name);
                            }
                          },
                          className: `w-full px-3 py-1.5 text-left text-xs font-mono flex items-center justify-between gap-2 cursor-pointer transition-colors ${b.isCurrent ? "bg-[#2E436E] text-white" : "text-[#DFE1E5] hover:bg-[#323438]"}`,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "flex items-center gap-1.5 truncate", children: [
                              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                                Check,
                                {
                                  className: `w-3 h-3 shrink-0 ${b.isCurrent ? "opacity-100" : "opacity-0"}`
                                }
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "truncate", children: b.name })
                            ] }),
                            ((b.ahead ?? 0) > 0 || (b.behind ?? 0) > 0) && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[10px] tabular-nums text-[#9DA0A8] shrink-0", children: [
                              (b.ahead ?? 0) > 0 ? `\u2191${b.ahead}` : "",
                              (b.ahead ?? 0) > 0 && (b.behind ?? 0) > 0 ? " " : "",
                              (b.behind ?? 0) > 0 ? `\u2193${b.behind}` : ""
                            ] })
                          ]
                        },
                        b.name
                      ))
                    ] }),
                    filteredBranches.remote.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: filteredBranches.local.length > 0 ? "mt-1 pt-1 border-t border-[#393B40]" : "", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "px-3 py-1 text-[10px] font-medium text-[#868A91]", children: [
                        "\u8FDC\u7A0B\u5206\u652F (",
                        filteredBranches.remote.length,
                        ")"
                      ] }),
                      filteredBranches.remote.slice(0, 40).map((b) => {
                        const localName = b.remoteName && b.name.startsWith(`${b.remoteName}/`) ? b.name.slice(b.remoteName.length + 1) : b.name.split("/").slice(1).join("/") || b.name;
                        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                          "button",
                          {
                            type: "button",
                            onClick: () => {
                              setOpenMenu(null);
                              onCheckoutBranch(activeRepo.id, localName, b.name);
                            },
                            className: "w-full px-3 py-1.5 text-left text-xs font-mono text-[#9DA0A8] hover:text-white hover:bg-[#323438] truncate cursor-pointer transition-colors",
                            title: `\u68C0\u51FA\u5E76\u8DDF\u8E2A\u8FDC\u7A0B\u5206\u652F ${b.name}`,
                            children: b.name
                          },
                          b.name
                        );
                      })
                    ] }),
                    filteredBranches.local.length === 0 && filteredBranches.remote.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "px-3 py-3 text-xs text-[#868A91] text-center", children: "\u65E0\u5339\u914D\u5206\u652F" })
                  ] })
                ] })
              ] }),
              (activeRepo.ahead > 0 || activeRepo.behind > 0) && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "span",
                {
                  className: "hidden sm:inline-flex items-center gap-1 text-[11px] font-mono tabular-nums shrink-0",
                  title: `\u9886\u5148\u8FDC\u7A0B ${activeRepo.ahead} \u4E2A\u63D0\u4EA4\uFF0C\u843D\u540E ${activeRepo.behind} \u4E2A\u63D0\u4EA4`,
                  children: [
                    activeRepo.ahead > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#548AF7]", children: [
                      "\u2191",
                      activeRepo.ahead
                    ] }),
                    activeRepo.behind > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "text-[#E0A545]", children: [
                      "\u2193",
                      activeRepo.behind
                    ] })
                  ]
                }
              )
            ] })
          )
        ] }),
        activeWorkspace && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                onClick: () => toggleMenu("sync"),
                title: autoSyncEnabled ? `\u81EA\u52A8\u76D1\u542C\u5DF2\u5F00\u542F\uFF08\u6BCF ${Math.round(syncIntervalSec / 60)} \u5206\u949F\u8282\u6D41\u540C\u6B65\uFF09` : "\u81EA\u52A8\u76D1\u542C\u5DF2\u6682\u505C\uFF08\u70B9\u51FB\u914D\u7F6E\uFF09",
                className: `h-7 w-7 rounded flex items-center justify-center transition-colors cursor-pointer ${openMenu === "sync" ? "bg-[#323438] text-white" : autoSyncEnabled ? "text-[#9DA0A8] hover:text-white hover:bg-[#323438]" : "text-[#6F737A] hover:text-[#DFE1E5] hover:bg-[#323438]"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5" })
              }
            ),
            openMenu === "sync" && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "absolute right-0 top-9 w-60 bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl p-3 space-y-3 z-50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "text-xs font-medium text-[#DFE1E5]", children: "\u81EA\u52A8\u76D1\u542C\u540C\u6B65" }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "text-[11px] text-[#868A91] mt-0.5", children: "\u8282\u6D41\u89E6\u53D1 fs.watch \u72B6\u6001\u66F4\u65B0" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: onToggleAutoSync,
                    className: `h-6 px-2.5 rounded text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${autoSyncEnabled ? "bg-[#57965C]/20 text-[#57965C] hover:bg-[#57965C]/30" : "bg-[#1E1F22] text-[#868A91] hover:text-white"}`,
                    children: autoSyncEnabled ? "\u5DF2\u5F00\u542F" : "\u5DF2\u6682\u505C"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pt-2 border-t border-[#393B40] space-y-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "text-[11px] text-[#868A91]", children: "\u72B6\u6001\u540C\u6B65\u8282\u6D41\u5468\u671F" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "grid grid-cols-4 gap-1 p-0.5 rounded bg-[#1E1F22]", children: [
                  { sec: 60, label: "1m" },
                  { sec: 120, label: "2m" },
                  { sec: 180, label: "3m" },
                  { sec: 300, label: "5m" }
                ].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "button",
                  {
                    type: "button",
                    disabled: !autoSyncEnabled,
                    onClick: () => onChangeSyncInterval(opt.sec),
                    className: `h-6 rounded text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-40 ${syncIntervalSec === opt.sec ? "bg-[#3574F0] text-white" : "text-[#9DA0A8] hover:text-white"}`,
                    children: opt.label
                  },
                  opt.sec
                )) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "button",
            {
              type: "button",
              onClick: onManualSyncAll,
              disabled: isSyncing,
              title: "\u7ACB\u5373\u540C\u6B65\u5DE5\u4F5C\u533A Git \u72B6\u6001",
              className: "h-7 px-2 rounded hover:bg-[#323438] text-xs text-[#9DA0A8] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isSyncing ? "animate-spin text-[#548AF7]" : ""}` }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hidden lg:inline", children: isSyncing ? "\u540C\u6B65\u4E2D" : "\u540C\u6B65" })
              ]
            }
          ),
          activeRepo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "button",
              {
                type: "button",
                disabled: isPullingActive,
                onClick: () => onRepoQuickPull(activeRepo.id),
                title: "\u667A\u80FD\u62C9\u53D6\u6700\u65B0\u63D0\u4EA4\uFF08\u65E0\u51B2\u7A81\u672C\u5730\u53D8\u66F4\u81EA\u52A8\u4FDD\u7559\uFF09",
                className: `h-7 px-2 rounded text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${activeRepo.behind > 0 ? "bg-[#E0A545]/15 text-[#E0A545] hover:bg-[#E0A545]/25" : "hover:bg-[#323438] text-[#DFE1E5]"}`,
                children: [
                  isPullingActive ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Download, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
                    "Pull",
                    activeRepo.behind > 0 ? ` \u2193${activeRepo.behind}` : ""
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => onRepoQuickPush(activeRepo.id),
                title: "\u63A8\u9001\u5F53\u524D\u5206\u652F\u5230\u8FDC\u7A0B",
                className: "h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Upload, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
                    "Push",
                    activeRepo.ahead > 0 ? ` \u2191${activeRepo.ahead}` : ""
                  ] })
                ]
              }
            )
          ] }) : activeWorkspace.repos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "button",
            {
              type: "button",
              onClick: onOpenBatchPull,
              className: "h-7 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Download, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "\u6279\u91CF\u62C9\u53D6" })
              ]
            }
          ) : null
        ] })
      ]
    }
  );
};

// src/components/WorkspaceBindModal.tsx
var import_react13 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var WorkspaceBindModal = ({
  isOpen,
  defaultRootPath = "",
  onClose,
  onBindWorkspace,
  onInitDemoWorkspace
}) => {
  const [name, setName] = (0, import_react13.useState)("");
  const [rootPath, setRootPath] = (0, import_react13.useState)(defaultRootPath);
  const [description, setDescription] = (0, import_react13.useState)("");
  const [scanDepth, setScanDepth] = (0, import_react13.useState)(2);
  const [autoFetchSec, setAutoFetchSec] = (0, import_react13.useState)(120);
  const [browserOpen, setBrowserOpen] = (0, import_react13.useState)(false);
  const [browserLoading, setBrowserLoading] = (0, import_react13.useState)(false);
  const [browseData, setBrowseData] = (0, import_react13.useState)(null);
  const [scanned, setScanned] = (0, import_react13.useState)(false);
  const [scanning, setScanning] = (0, import_react13.useState)(false);
  const [binding, setBinding] = (0, import_react13.useState)(false);
  const [initializingDemo, setInitializingDemo] = (0, import_react13.useState)(false);
  const [errorMsg, setErrorMsg] = (0, import_react13.useState)(null);
  const [candidates, setCandidates] = (0, import_react13.useState)([]);
  (0, import_react13.useEffect)(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    if (!rootPath && defaultRootPath) {
      setRootPath(defaultRootPath);
      const base = defaultRootPath.split(/[\\/]/).filter(Boolean).pop();
      if (base && !name) setName(base);
    }
  }, [isOpen, defaultRootPath]);
  if (!isOpen) return null;
  const loadDirectory = async (dir) => {
    setBrowserLoading(true);
    setErrorMsg(null);
    try {
      const res = await gitBridge.browseFs(dir);
      setBrowseData(res);
      if (!rootPath) {
        setRootPath(res.currentDir);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBrowserLoading(false);
    }
  };
  const handleToggleBrowser = () => {
    const next = !browserOpen;
    setBrowserOpen(next);
    if (next) {
      void loadDirectory(rootPath.trim() || defaultRootPath || void 0);
    }
  };
  const handleScanPath = async (targetPath) => {
    const trimmed = targetPath.trim();
    if (!trimmed) return;
    setScanning(true);
    setErrorMsg(null);
    try {
      const res = await gitBridge.scanWorkspace(trimmed, scanDepth);
      setCandidates(res.repos);
      setScanned(true);
      if (!name.trim()) {
        const base = trimmed.split(/[\\/]/).filter(Boolean).pop();
        if (base) setName(base);
      }
      if (res.repos.length === 0) {
        setErrorMsg(`\u5728\u76EE\u5F55 ${trimmed} (\u6DF1\u5EA6 ${scanDepth} \u5C42) \u4E0B\u672A\u626B\u63CF\u5230 .git \u4ED3\u5E93`);
      }
    } catch (err) {
      setCandidates([]);
      setScanned(false);
      setErrorMsg(err.message);
    } finally {
      setScanning(false);
    }
  };
  const handleConfirm = async (e) => {
    e.preventDefault();
    if (!rootPath.trim()) {
      setErrorMsg("\u8BF7\u8F93\u5165\u6216\u6D4F\u89C8\u9009\u62E9\u4E00\u4E2A\u672C\u5730\u76EE\u5F55");
      return;
    }
    setErrorMsg(null);
    setBinding(true);
    try {
      const selectedRepos = scanned ? candidates.filter((c) => c.selected).map((c) => ({ name: c.name, path: c.path })) : [];
      const fallbackName = rootPath.trim().split(/[\\/]/).filter(Boolean).pop() || "\u65B0\u5EFA DSH \u5DE5\u4F5C\u533A";
      const res = await gitBridge.bindWorkspace({
        name: name.trim() || fallbackName,
        rootPath: rootPath.trim(),
        scanDepth,
        autoFetchSec,
        description: description.trim() || `${rootPath.trim()} \u672C\u5730\u5DE5\u4F5C\u533A`,
        repos: selectedRepos
      });
      if (res.workspace.repos.length === 0) {
        setErrorMsg("\u6240\u9009\u76EE\u5F55\u4E0B\u672A\u53D1\u73B0\u4EFB\u4F55 .git \u4ED3\u5E93\uFF0C\u8BF7\u8C03\u6574\u626B\u63CF\u6DF1\u5EA6\u6216\u9009\u62E9\u5305\u542B Git \u4ED3\u5E93\u7684\u76EE\u5F55");
        setBinding(false);
        return;
      }
      onBindWorkspace(res.workspace);
      onClose();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBinding(false);
    }
  };
  const handleCreateRealDemo = async () => {
    setErrorMsg(null);
    setInitializingDemo(true);
    try {
      await onInitDemoWorkspace();
      onClose();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setInitializingDemo(false);
    }
  };
  const selectedCount = candidates.filter((c) => c.selected).length;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "w-full max-w-2xl max-h-[92vh] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "px-4 py-3 border-b border-[#393B40] flex items-center justify-between bg-[#26282E] shrink-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "text-sm font-semibold text-[#DFE1E5]", children: "\u7ED1\u5B9A\u672C\u5730 Git \u5DE5\u4F5C\u533A" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer",
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { onSubmit: handleConfirm, className: "p-4 space-y-3.5 overflow-y-auto flex-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "block text-xs font-medium text-[#9DA0A8] mb-1.5", children: "\u5DE5\u4F5C\u533A\u540D\u79F0" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              type: "text",
              value: name,
              onChange: (e) => setName(e.target.value),
              placeholder: "\u9ED8\u8BA4\u53D6\u76EE\u5F55\u540D...",
              className: "w-full h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "block text-xs font-medium text-[#9DA0A8] mb-1.5", children: "\u76EE\u5F55\u626B\u63CF\u6DF1\u5EA6 & Fetch \u5468\u671F" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              "select",
              {
                value: scanDepth,
                onChange: (e) => setScanDepth(Number(e.target.value)),
                className: "h-8 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 1, children: "\u6DF1\u5EA6 1 \u5C42" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 2, children: "\u6DF1\u5EA6 2 \u5C42" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 3, children: "\u6DF1\u5EA6 3 \u5C42" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 4, children: "\u6DF1\u5EA6 4 \u5C42" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              "select",
              {
                value: autoFetchSec,
                onChange: (e) => setAutoFetchSec(Number(e.target.value)),
                className: "h-8 px-2 flex-1 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 60, children: "\u6BCF 1 \u5206\u949F\u81EA\u52A8\u76D1\u542C/\u540C\u6B65" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 120, children: "\u6BCF 2 \u5206\u949F\u81EA\u52A8\u76D1\u542C/\u540C\u6B65" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 180, children: "\u6BCF 3 \u5206\u949F\u81EA\u52A8\u76D1\u542C/\u540C\u6B65" }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: 300, children: "\u6BCF 5 \u5206\u949F\u81EA\u52A8\u76D1\u542C/\u540C\u6B65" })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "block text-xs font-medium text-[#9DA0A8] mb-1.5", children: "\u672C\u5730\u6839\u76EE\u5F55\u8DEF\u5F84 (\u5355\u4ED3\u5E93\u76EE\u5F55\u6216\u5305\u542B\u591A\u4E2A Git \u4ED3\u5E93\u7684\u7236\u76EE\u5F55)" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              type: "text",
              required: true,
              value: rootPath,
              onChange: (e) => {
                setRootPath(e.target.value);
                setScanned(false);
                setErrorMsg(null);
              },
              placeholder: "\u4F8B\u5982 D:\\Code\\project \u6216 /path/to/repos",
              className: "flex-1 min-w-[180px] h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              onClick: handleToggleBrowser,
              className: `h-8 px-2.5 rounded border text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${browserOpen ? "bg-[#2E436E] border-[#3574F0] text-white" : "bg-[#1E1F22] hover:bg-[#26282E] border-[#393B40] text-[#DFE1E5]"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FolderOpen, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "\u6D4F\u89C8\u76EE\u5F55" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              disabled: scanning,
              onClick: () => handleScanPath(rootPath),
              className: "h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] disabled:opacity-50 text-xs font-medium text-[#DFE1E5] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
              children: [
                scanning ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 text-[#3574F0] animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FolderSearch, { className: "w-3.5 h-3.5 text-[#3574F0]" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: scanning ? "\u626B\u63CF\u4E2D..." : "\u626B\u63CF .git \u4ED3\u5E93" })
              ]
            }
          )
        ] })
      ] }),
      browserOpen && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "border border-[#3574F0]/50 rounded bg-[#1E1F22] overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex flex-wrap items-center gap-1", children: (browseData?.roots ?? []).map((rt) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              onClick: () => loadDirectory(rt),
              className: `px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer ${browseData?.currentDir === rt ? "bg-[#2E436E] border-[#3574F0] text-white" : "bg-[#1E1F22] border-[#393B40] text-[#9DA0A8] hover:text-white"}`,
              children: rt
            },
            rt
          )) }),
          browseData?.parentDir && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => loadDirectory(browseData.parentDir),
              className: "px-2 py-0.5 rounded bg-[#1E1F22] hover:bg-[#2B2D30] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ArrowUp, { className: "w-3 h-3" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "\u4E0A\u7EA7\u76EE\u5F55" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "px-3 py-1.5 border-b border-[#323438] flex items-center justify-between gap-2 text-[11px]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "font-mono text-[#DFE1E5] truncate", children: browseData?.currentDir || "\u52A0\u8F7D\u4E2D..." }),
          browseData && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              onClick: () => {
                const chosen = browseData.currentDir;
                setRootPath(chosen);
                const base = chosen.split(/[\\/]/).filter(Boolean).pop();
                if (base && !name.trim()) setName(base);
                setBrowserOpen(false);
                void handleScanPath(chosen);
              },
              className: "px-2 py-0.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white shrink-0 cursor-pointer",
              children: "\u9009\u62E9\u6B64\u76EE\u5F55\u5E76\u626B\u63CF"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "max-h-40 overflow-y-auto divide-y divide-[#2B2D30]", children: browserLoading ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "p-4 text-center text-xs text-[#868A91]", children: "\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u76EE\u5F55..." }) : !browseData || browseData.entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "p-4 text-center text-xs text-[#6F737A]", children: "\u8BE5\u76EE\u5F55\u4E0B\u65E0\u5B50\u6587\u4EF6\u5939" }) : browseData.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "div",
          {
            onClick: () => loadDirectory(entry.path),
            className: "px-3 py-1.5 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-2 min-w-0", children: [
                entry.isGitRepo ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FolderGit2, { className: "w-3.5 h-3.5 text-[#57965C] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Folder, { className: "w-3.5 h-3.5 text-[#868A91] shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "font-mono text-[#DFE1E5] truncate", children: entry.name })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
                entry.isGitRepo && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "text-[10px] font-mono text-[#57965C]", children: ".git \u4ED3\u5E93" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      setRootPath(entry.path);
                      setName(entry.name);
                      setBrowserOpen(false);
                      void handleScanPath(entry.path);
                    },
                    className: "px-1.5 py-0.5 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-[10px] text-[#9DA0A8] hover:text-white cursor-pointer",
                    children: "\u9009\u4E2D"
                  }
                )
              ] })
            ]
          },
          entry.path
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "block text-xs font-medium text-[#9DA0A8] mb-1.5", children: "\u5DE5\u4F5C\u533A\u63CF\u8FF0 (\u53EF\u9009)" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "input",
          {
            type: "text",
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: "\u4F8B\u5982\uFF1A\u6838\u5FC3\u5FAE\u670D\u52A1\u591A\u4ED3\u5E93\u5DE5\u4F5C\u533A",
            className: "w-full h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
          }
        )
      ] }),
      errorMsg && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "px-3 py-2 rounded bg-[#48272B]/70 border border-[#F75464]/40 text-xs text-[#F75464] flex items-start gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: errorMsg })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "border border-[#393B40] rounded bg-[#1E1F22]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "px-3 py-2 border-b border-[#393B40] flex items-center justify-between text-xs text-[#9DA0A8]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: scanned ? `\u5DF2\u53D1\u73B0 ${candidates.length} \u4E2A\u771F\u5B9E Git \u4ED3\u5E93` : "\u70B9\u51FB\u300C\u626B\u63CF .git \u4ED3\u5E93\u300D\u9884\u89C8\u4ED3\u5E93\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u786E\u8BA4\u7ED1\u5B9A" }),
          scanned && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "font-mono tabular-nums text-[#57965C]", children: [
            "\u5DF2\u9009\u4E2D ",
            selectedCount
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "divide-y divide-[#323438] max-h-36 overflow-y-auto", children: candidates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "px-3 py-4 text-xs text-[#6F737A] text-center", children: "\u5C1A\u672A\u626B\u63CF\u5230\u4ED3\u5E93\uFF1B\u4E5F\u53EF\u70B9\u51FB\u5DE6\u4E0B\u89D2\u751F\u6210\u4E00\u5957\u771F\u5B9E\u7684\u672C\u5730 Bare Remote \u591A\u4ED3\u5E93\u6D4B\u8BD5\u5DE5\u4F5C\u533A\u3002" }) : candidates.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "label",
          {
            className: "px-3 py-2 flex items-center justify-between gap-3 text-xs hover:bg-[#26282E] cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: item.selected,
                    onChange: () => {
                      setCandidates(
                        (prev) => prev.map((c, i) => i === idx ? { ...c, selected: !c.selected } : c)
                      );
                    },
                    className: "rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "font-medium text-[#DFE1E5] truncate", children: item.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "text-[11px] font-mono text-[#6F737A] truncate", children: item.path })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "text-[11px] font-mono text-[#548AF7] shrink-0", children: item.branch })
            ]
          },
          item.path
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#393B40]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            disabled: initializingDemo,
            onClick: handleCreateRealDemo,
            className: "h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] disabled:opacity-50 text-xs font-medium text-[#548AF7] flex items-center gap-1.5 cursor-pointer",
            children: [
              initializingDemo ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sparkles, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: initializingDemo ? "\u751F\u6210\u4E2D..." : "\u521D\u59CB\u5316\u771F\u5B9E Git \u6D4B\u8BD5\u5DE5\u4F5C\u533A" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] cursor-pointer",
              children: "\u53D6\u6D88"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "submit",
              disabled: binding || scanned && selectedCount === 0,
              className: "h-8 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer",
              children: [
                binding ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Check, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: binding ? "\u7ED1\u5B9A\u4E2D..." : "\u786E\u8BA4\u7ED1\u5B9A\u5DE5\u4F5C\u533A" })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] }) });
};

// src/App.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function nowTimeStr() {
  return (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8);
}
function normalizeRepository(raw) {
  return {
    ...raw,
    changes: Array.isArray(raw.changes) ? raw.changes.map((c) => ({
      ...c,
      hunks: Array.isArray(c.hunks) ? c.hunks : []
    })) : [],
    commits: Array.isArray(raw.commits) ? raw.commits.map((c) => ({
      ...c,
      parents: Array.isArray(c.parents) ? c.parents : [],
      refs: Array.isArray(c.refs) ? c.refs : [],
      files: Array.isArray(c.files) ? c.files : []
    })) : [],
    branches: Array.isArray(raw.branches) ? raw.branches : [],
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    remotes: Array.isArray(raw.remotes) ? raw.remotes : [],
    changelists: Array.isArray(raw.changelists) ? raw.changelists : [],
    shelves: Array.isArray(raw.shelves) ? raw.shelves.map((s) => ({
      ...s,
      files: Array.isArray(s.files) ? s.files : []
    })) : [],
    stashes: Array.isArray(raw.stashes) ? raw.stashes.map((s) => ({
      ...s,
      files: Array.isArray(s.files) ? s.files : []
    })) : [],
    commitHistory: Array.isArray(raw.commitHistory) ? raw.commitHistory : []
  };
}
function normalizeWorkspace(raw) {
  return {
    ...raw,
    repos: Array.isArray(raw.repos) ? raw.repos.map(normalizeRepository) : []
  };
}
var WorkbenchErrorBoundary = class extends import_react14.Component {
  constructor() {
    super(...arguments);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("[dsh-git-workbench] Uncaught render error:", error, info.componentStack);
  }
  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }
  render() {
    if (this.state.error) {
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "div",
        {
          className: this.props.embedded ? "dsh-git-workbench-root h-full w-full min-h-0 flex items-center justify-center bg-[#1E1F22] text-[#DFE1E5] p-6" : "dsh-git-workbench-root h-screen w-screen flex items-center justify-center bg-[#1E1F22] text-[#DFE1E5] p-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "w-full max-w-md bg-[#2B2D30] border border-[#F75464]/50 rounded-lg p-5 space-y-3 shadow-xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center gap-2 text-[#F75464] text-sm font-semibold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "Git \u5DE5\u4F5C\u53F0\u53D1\u751F\u5F02\u5E38" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs font-mono text-[#9DA0A8] break-all", children: this.state.error.message || String(this.state.error) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "pt-1", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => this.setState({ error: null }),
                className: "h-8 px-3.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white inline-flex items-center gap-1.5 cursor-pointer",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u91CD\u65B0\u52A0\u8F7D\u5DE5\u4F5C\u53F0" })
                ]
              }
            ) })
          ] })
        }
      );
    }
    return this.props.children;
  }
};
function DshGitWorkbenchAppInner({
  embedded = false,
  apiBase = "/api",
  sessionId = null,
  sessionCwd = null,
  sessionWorkspaceName = null,
  tabVisible = true,
  onOpenSourceFile,
  includeExtraRoots,
  onChangeRoots,
  scopeKey
}) {
  const sessionScoped = embedded;
  const resolver = (0, import_react14.useMemo)(() => createGitBridge(apiBase), [apiBase]);
  const initialCache = (0, import_react14.useMemo)(() => getAppMemory(scopeKey), []);
  const [workspaces, setWorkspaces] = (0, import_react14.useState)(
    () => initialCache?.workspaces ?? []
  );
  const [initialLoading, setInitialLoading] = (0, import_react14.useState)(
    () => embedded || !(initialCache && initialCache.workspaces.length > 0 && initialCache.activeWorkspaceId)
  );
  const [loadError, setLoadError] = (0, import_react14.useState)(null);
  const [environment, setEnvironment] = (0, import_react14.useState)(
    () => initialCache?.environment ?? null
  );
  const [activeWorkspaceId, setActiveWorkspaceId] = (0, import_react14.useState)(
    () => initialCache?.activeWorkspaceId ?? null
  );
  const [activeRepoId, setActiveRepoId] = (0, import_react14.useState)(
    () => initialCache?.activeRepoId ?? null
  );
  const [selectedRepoIds, setSelectedRepoIds] = (0, import_react14.useState)(
    () => initialCache?.selectedRepoIds ?? []
  );
  const [consoleLogs, setConsoleLogs] = (0, import_react14.useState)(
    () => initialCache?.consoleLogs ?? []
  );
  const [bindModalOpen, setBindModalOpen] = (0, import_react14.useState)(false);
  const [batchDrawerOpen, setBatchDrawerOpen] = (0, import_react14.useState)(false);
  const [pushModalRepoId, setPushModalRepoId] = (0, import_react14.useState)(null);
  const [pullStrategy, setPullStrategy] = (0, import_react14.useState)(
    () => initialCache?.pullStrategy ?? "rebase"
  );
  const [batchConcurrency, setBatchConcurrency] = (0, import_react14.useState)(
    () => initialCache?.batchConcurrency ?? 6
  );
  const [batchTasks, setBatchTasks] = (0, import_react14.useState)([]);
  const [isBatchRunning, setIsBatchRunning] = (0, import_react14.useState)(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = (0, import_react14.useState)(
    () => initialCache?.autoSyncEnabled ?? true
  );
  const [isSyncing, setIsSyncing] = (0, import_react14.useState)(false);
  const [busyAction, setBusyAction] = (0, import_react14.useState)(null);
  const [quickBindingCwd, setQuickBindingCwd] = (0, import_react14.useState)(false);
  const [initializingDemo, setInitializingDemo] = (0, import_react14.useState)(false);
  const [initializingGit, setInitializingGit] = (0, import_react14.useState)(false);
  const [toast, setToast] = (0, import_react14.useState)(null);
  const [sourcePreview, setSourcePreview] = (0, import_react14.useState)(null);
  const [fileChoices, setFileChoices] = (0, import_react14.useState)([]);
  const [focusFileRequest, setFocusFileRequest] = (0, import_react14.useState)(null);
  const resolveSeqRef = (0, import_react14.useRef)(0);
  const lastResolvedKeyRef = (0, import_react14.useRef)(initialCache?.lastResolvedKey ?? "");
  const lastFetchedAtRef = (0, import_react14.useRef)(initialCache?.lastFetchedAt ?? 0);
  const activeWorkspaceIdRef = (0, import_react14.useRef)(activeWorkspaceId);
  activeWorkspaceIdRef.current = activeWorkspaceId;
  (0, import_react14.useEffect)(() => {
    if (workspaces.length === 0 && lastFetchedAtRef.current === 0) {
      return;
    }
    setAppMemory(scopeKey, {
      workspaces,
      environment,
      activeWorkspaceId,
      activeRepoId,
      selectedRepoIds,
      consoleLogs,
      pullStrategy,
      batchConcurrency,
      autoSyncEnabled,
      lastResolvedKey: lastResolvedKeyRef.current,
      lastFetchedAt: lastFetchedAtRef.current
    });
  }, [
    scopeKey,
    workspaces,
    environment,
    activeWorkspaceId,
    activeRepoId,
    selectedRepoIds,
    consoleLogs,
    pullStrategy,
    batchConcurrency,
    autoSyncEnabled
  ]);
  const activeWorkspace = (0, import_react14.useMemo)(
    () => sessionScoped ? workspaces.find((w) => w.id === activeWorkspaceId) ?? null : workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0] ?? null,
    [sessionScoped, workspaces, activeWorkspaceId]
  );
  const gitBridge2 = (0, import_react14.useMemo)(
    () => createGitBridge(apiBase, sessionId, activeWorkspace?.id, activeWorkspace?.scope?.revision),
    [apiBase, sessionId, activeWorkspace?.id, activeWorkspace?.scope?.revision]
  );
  const syncIntervalSec = (0, import_react14.useMemo)(() => {
    const raw = activeWorkspace?.autoFetchSec ?? 120;
    return Math.min(300, Math.max(60, Math.round(raw)));
  }, [activeWorkspace?.autoFetchSec]);
  const activeRepo = (0, import_react14.useMemo)(
    () => activeWorkspace?.repos.find((r) => r.id === activeRepoId) ?? null,
    [activeWorkspace, activeRepoId]
  );
  const pushModalRepo = (0, import_react14.useMemo)(
    () => activeWorkspace?.repos.find((r) => r.id === pushModalRepoId) ?? null,
    [activeWorkspace, pushModalRepoId]
  );
  const notify = (0, import_react14.useCallback)((msg) => {
    setToast(msg);
  }, []);
  (0, import_react14.useEffect)(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);
  const appendConsole = (0, import_react14.useCallback)(
    (repoName, cwd, command, output, exitCode = 0, durationMs = 0) => {
      setConsoleLogs((prev) => [
        {
          id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: nowTimeStr(),
          repoName,
          cwd,
          command,
          exitCode,
          durationMs,
          output
        },
        ...prev.slice(0, 149)
      ]);
    },
    []
  );
  const recordCliResult = (0, import_react14.useCallback)(
    (repo, cmdResult) => {
      const out = [cmdResult.stdout, cmdResult.stderr].filter(Boolean).join("\n").trim() || "(completed with no output)";
      appendConsole(
        repo.name,
        repo.path,
        cmdResult.command,
        out,
        cmdResult.exitCode,
        cmdResult.durationMs
      );
    },
    [appendConsole]
  );
  const replaceRepoInWorkspaces = (0, import_react14.useCallback)((nextRepo) => {
    if (!nextRepo || typeof nextRepo !== "object" || !nextRepo.id) return;
    const normalized = normalizeRepository(nextRepo);
    setWorkspaces(
      (prev) => prev.map(
        (ws) => ws.repos.some((r) => r.id === normalized.id) ? {
          ...ws,
          repos: ws.repos.map((r) => r.id === normalized.id ? normalized : r)
        } : ws
      )
    );
  }, []);
  const upsertWorkspace = (0, import_react14.useCallback)((nextWs) => {
    if (!nextWs || typeof nextWs !== "object" || !nextWs.id) return;
    const normalized = normalizeWorkspace(nextWs);
    setWorkspaces((prev) => {
      const exists = prev.some((w) => w.id === normalized.id);
      return exists ? prev.map((w) => w.id === normalized.id ? normalized : w) : [...prev, normalized];
    });
  }, []);
  const syncSessionWorkspace = (0, import_react14.useCallback)(
    async (force = false) => {
      if (!sessionScoped) return;
      if (!tabVisible) return;
      const nextKey = scopeKey;
      if (!force && lastResolvedKeyRef.current === nextKey && activeWorkspaceIdRef.current) {
        setInitialLoading(false);
        return;
      }
      const seq = ++resolveSeqRef.current;
      if (!activeWorkspaceIdRef.current) {
        setInitialLoading(true);
      }
      setLoadError(null);
      try {
        const res = await resolver.resolveSessionWorkspace({
          includeExtraRoots,
          rootPath: sessionCwd ?? void 0,
          sessionId: sessionId ?? void 0,
          name: sessionWorkspaceName ?? void 0
        });
        if (seq !== resolveSeqRef.current) return;
        if (res?.workspace && typeof res.workspace === "object") {
          const resolvedWs = normalizeWorkspace(res.workspace);
          const isDifferentWorkspace = activeWorkspaceIdRef.current !== resolvedWs.id;
          lastResolvedKeyRef.current = nextKey;
          lastFetchedAtRef.current = Date.now();
          setWorkspaces([resolvedWs]);
          setSelectedRepoIds((prev) => prev.filter((id) => resolvedWs.repos.some((r) => r.id === id)));
          setActiveWorkspaceId(resolvedWs.id);
          const repoList = resolvedWs.repos;
          setActiveRepoId((prevRepoId) => {
            if (repoList.length === 1) return repoList[0].id;
            if (!isDifferentWorkspace && prevRepoId && repoList.some((r) => r.id === prevRepoId)) {
              return prevRepoId;
            }
            return null;
          });
          if (isDifferentWorkspace) {
            setSelectedRepoIds([]);
            setBatchTasks([]);
            appendConsole(
              "Session",
              resolvedWs.rootPath,
              `resolve-session-workspace (${repoList.length} repos)`,
              `\u5DF2\u81EA\u52A8\u5207\u6362\u81F3\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A ${resolvedWs.rootPath}${repoList.length > 0 ? ` (${repoList.length} \u4E2A Git \u4ED3\u5E93)` : " (\u672A\u68C0\u6D4B\u5230 Git \u4ED3\u5E93)"}`
            );
          }
        } else {
          setActiveWorkspaceId(null);
          setActiveRepoId(null);
        }
      } catch (err) {
        if (seq !== resolveSeqRef.current) return;
        setActiveWorkspaceId(null);
        setActiveRepoId(null);
        setLoadError(err.message || "\u65E0\u6CD5\u89E3\u6790\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A");
      } finally {
        if (seq === resolveSeqRef.current) {
          setInitialLoading(false);
        }
      }
    },
    [resolver, includeExtraRoots, scopeKey, sessionScoped, sessionId, sessionCwd, sessionWorkspaceName, tabVisible, appendConsole]
  );
  const loadWorkspaces = (0, import_react14.useCallback)(async (force = false) => {
    if (!force && activeWorkspaceIdRef.current && lastFetchedAtRef.current > 0) {
      setInitialLoading(false);
      return;
    }
    if (!activeWorkspaceIdRef.current) {
      setInitialLoading(true);
    }
    setLoadError(null);
    try {
      const res = await resolver.getWorkspaces();
      if (!Array.isArray(res?.workspaces)) {
        throw new Error("\u540E\u7AEF\u8FD4\u56DE\u7684 workspaces \u6570\u636E\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u7AEF\u662F\u5426\u6B63\u5E38\u542F\u52A8");
      }
      const normalizedList = res.workspaces.map(normalizeWorkspace);
      lastFetchedAtRef.current = Date.now();
      setWorkspaces(normalizedList);
      setEnvironment(res.environment ?? null);
      setActiveWorkspaceId(
        (prev) => prev && normalizedList.some((w) => w.id === prev) ? prev : res.activeWorkspaceId ?? normalizedList[0]?.id ?? null
      );
    } catch (err) {
      setLoadError(err.message || "\u65E0\u6CD5\u8FDE\u63A5 Git Workbench \u540E\u7AEF\u670D\u52A1");
    } finally {
      setInitialLoading(false);
    }
  }, []);
  (0, import_react14.useEffect)(() => {
    if (sessionScoped) void syncSessionWorkspace(true);
    else void loadWorkspaces(false);
    return () => {
      resolveSeqRef.current++;
    };
  }, [sessionScoped, syncSessionWorkspace, loadWorkspaces]);
  (0, import_react14.useEffect)(() => {
    if (!autoSyncEnabled || !activeWorkspace || !tabVisible || activeWorkspace.scope?.previewOnly) return;
    let timer;
    const unsubscribe = gitBridge2.subscribeEvents(({ workspaceId }) => {
      if (workspaceId !== activeWorkspace.id) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (sessionScoped) void syncSessionWorkspace(true);
        else void loadWorkspaces(true);
      }, 180);
    });
    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [
    gitBridge2,
    activeWorkspace?.id,
    activeWorkspace?.scope?.previewOnly,
    autoSyncEnabled,
    tabVisible,
    sessionScoped,
    syncSessionWorkspace,
    loadWorkspaces
  ]);
  (0, import_react14.useEffect)(() => {
    if (!autoSyncEnabled || !activeWorkspace || !tabVisible || activeWorkspace.scope?.previewOnly) return;
    let stopped = false;
    let running = false;
    const interval = setInterval(async () => {
      if (running) return;
      running = true;
      const seq = resolveSeqRef.current;
      try {
        const res = await gitBridge2.syncWorkspace(activeWorkspace.id);
        if (!stopped && seq === resolveSeqRef.current) upsertWorkspace(res.workspace);
      } catch {
        if (!stopped && sessionScoped) void syncSessionWorkspace(true);
      } finally {
        running = false;
      }
    }, syncIntervalSec * 1e3);
    return () => {
      stopped = true;
      clearInterval(interval);
    };
  }, [
    gitBridge2,
    autoSyncEnabled,
    activeWorkspace?.id,
    activeWorkspace?.scope?.previewOnly,
    syncIntervalSec,
    sessionScoped,
    tabVisible,
    upsertWorkspace,
    syncSessionWorkspace
  ]);
  const findRepoById = (0, import_react14.useCallback)(
    (repoId) => activeWorkspace?.repos.find((r) => r.id === repoId) ?? workspaces.flatMap((w) => w.repos).find((r) => r.id === repoId),
    [activeWorkspace, workspaces]
  );
  const handleOpenSourceFile = (0, import_react14.useCallback)(
    async (repoId, filePath, opts) => {
      const repo = findRepoById(repoId);
      if (!repo) return;
      if (!opts?.ref && !opts?.forceModal && onOpenSourceFile) {
        try {
          const absPath = joinRepoPath(repo.path, filePath);
          const opened = await onOpenSourceFile(absPath, opts?.line);
          if (opened) {
            const fileName = filePath.split(/[\\/]/).pop() || filePath;
            notify(`\u5DF2\u5728 DSH \u6587\u4EF6\u67E5\u770B\u5668\u4E2D\u6253\u5F00\uFF1A${fileName}`);
            return;
          }
        } catch {
        }
      }
      setSourcePreview({
        repoId: repo.id,
        repoName: repo.name,
        filePath,
        refHash: opts?.ref,
        line: opts?.line
      });
    },
    [findRepoById, onOpenSourceFile, notify]
  );
  const activeWorkspaceRef = (0, import_react14.useRef)(null);
  activeWorkspaceRef.current = activeWorkspace;
  const chooseFile = (0, import_react14.useCallback)((match) => {
    setFileChoices([]);
    setActiveRepoId(match.repoId);
    setFocusFileRequest({ ...match, nonce: Date.now() });
  }, []);
  const focusPathInWorkspace = (0, import_react14.useCallback)(
    (rawPath) => {
      const trimmed = rawPath.trim();
      if (!trimmed) return;
      const ws = activeWorkspaceRef.current;
      if (!ws || ws.repos.length === 0) {
        notify("\u5F53\u524D\u5DE5\u4F5C\u533A\u5C1A\u65E0\u53EF\u7528 Git \u4ED3\u5E93");
        return;
      }
      const choices = workbenchFileCandidates(ws.repos, trimmed, ws.rootPath);
      if (choices.length === 1) {
        chooseFile(choices[0]);
      } else {
        setFileChoices(choices);
        if (!choices.length) notify("\u5F53\u524D\u5DE5\u4F5C\u533A\u672A\u627E\u5230\u6587\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u8303\u56F4\u3002");
      }
    },
    [notify, chooseFile]
  );
  (0, import_react14.useEffect)(() => {
    if (!tabVisible || initialLoading || !activeWorkspace?.repos.length) return;
    const onFocusFile = (event) => {
      const detail = event.detail;
      if (!detail?.path || detail.sessionId && detail.sessionId !== sessionId) return;
      consumePendingFocusFile(sessionId);
      focusPathInWorkspace(detail.path);
    };
    window.addEventListener("dsh-git-workbench:focus-file", onFocusFile);
    const pending = consumePendingFocusFile(sessionId);
    if (pending) focusPathInWorkspace(pending);
    return () => window.removeEventListener("dsh-git-workbench:focus-file", onFocusFile);
  }, [activeWorkspace, focusPathInWorkspace, sessionId, tabVisible, initialLoading]);
  const runRealRepoAction = async (repoId, action, successToast) => {
    try {
      const res = await action();
      if (!res?.repo || typeof res.repo !== "object") {
        throw new Error("\u540E\u7AEF\u672A\u8FD4\u56DE\u6709\u6548\u7684\u4ED3\u5E93\u72B6\u6001\u6570\u636E");
      }
      const normalizedRepo = normalizeRepository(res.repo);
      replaceRepoInWorkspaces(normalizedRepo);
      if (res.cmdResult) {
        recordCliResult(normalizedRepo, res.cmdResult);
      }
      if (res.cmdResult && res.cmdResult.exitCode !== 0) {
        const errLine = (res.cmdResult.stderr || "").split(/\r?\n/).find((l) => l.trim()) || (res.cmdResult.stdout || "").split(/\r?\n/).find((l) => l.trim()) || "Git \u547D\u4EE4\u6267\u884C\u5931\u8D25";
        notify(`${normalizedRepo.name}: ${errLine}`);
      } else if (successToast) {
        notify(
          typeof successToast === "function" ? successToast(normalizedRepo) : successToast
        );
      }
      return { ...res, repo: normalizedRepo };
    } catch (err) {
      const msg = err.message;
      const targetRepo = findRepoById(repoId);
      if (targetRepo) {
        appendConsole(targetRepo.name, targetRepo.path, "git action", msg, 1);
      }
      notify(msg);
      return null;
    }
  };
  const handleSelectWorkspace = async (wsId) => {
    try {
      const res = await gitBridge2.activateWorkspace(wsId);
      upsertWorkspace(res.workspace);
      setActiveWorkspaceId(wsId);
      setActiveRepoId(null);
      setSelectedRepoIds([]);
      setBatchTasks([]);
      notify(`\u5DF2\u5207\u6362\u5DE5\u4F5C\u533A\uFF1A${res.workspace.name}`);
    } catch (err) {
      notify(err.message);
    }
  };
  const handleBindWorkspace = (ws) => {
    upsertWorkspace(ws);
    setActiveWorkspaceId(ws.id);
    setActiveRepoId(null);
    setSelectedRepoIds([]);
    setBatchTasks([]);
    appendConsole(
      "Workspace",
      ws.rootPath,
      `dsh-workspace bind "${ws.name}" (${ws.repos.length} repos)`,
      `\u5DF2\u7ED1\u5B9A\u672C\u5730\u5DE5\u4F5C\u533A ${ws.rootPath} \u5E76\u542F\u52A8\u5B9E\u65F6\u6587\u4EF6\u7CFB\u7EDF\u76D1\u542C\u3002`
    );
    notify(`\u5DF2\u7ED1\u5B9A\u672C\u5730\u5DE5\u4F5C\u533A\uFF1A${ws.name} (${ws.repos.length} \u4E2A\u4ED3\u5E93)`);
  };
  const handleQuickBindCwd = async () => {
    if (!environment?.cwd) return;
    setQuickBindingCwd(true);
    try {
      const scanRes = await gitBridge2.scanWorkspace(environment.cwd, 2);
      if (scanRes.repos.length === 0) {
        setBindModalOpen(true);
        notify("\u5F53\u524D\u76EE\u5F55\u672A\u626B\u63CF\u5230 Git \u4ED3\u5E93\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u76EE\u5F55");
        return;
      }
      const folderName = environment.cwd.split(/[\\/]/).filter(Boolean).pop() || "Local Workspace";
      const bindRes = await gitBridge2.bindWorkspace({
        name: folderName,
        rootPath: environment.cwd,
        scanDepth: 2,
        autoFetchSec: 60,
        description: `\u81EA\u52A8\u626B\u63CF\u7ED1\u5B9A\u81EA ${environment.cwd}`,
        repos: scanRes.repos.map((r) => ({ name: r.name, path: r.path }))
      });
      handleBindWorkspace(bindRes.workspace);
    } catch (err) {
      notify(`\u5FEB\u6377\u7ED1\u5B9A\u5931\u8D25\uFF1A${err.message}`);
    } finally {
      setQuickBindingCwd(false);
    }
  };
  const handleInitDemoWorkspace = async () => {
    setInitializingDemo(true);
    try {
      notify("\u6B63\u5728\u521D\u59CB\u5316\u672C\u5730\u771F\u5B9E Git \u4ED3\u5E93\u4E0E Bare Remote...");
      const res = await gitBridge2.initDemoWorkspace();
      upsertWorkspace(res.workspace);
      setActiveWorkspaceId(res.workspace.id);
      setActiveRepoId(null);
      setSelectedRepoIds([]);
      setBatchTasks([]);
      appendConsole(
        "Workspace",
        res.workspace.rootPath,
        `git init --bare && git clone (${res.workspace.repos.length} repos)`,
        `\u5DF2\u5728 ${res.workspace.rootPath} \u751F\u6210\u771F\u5B9E Git \u6D4B\u8BD5\u96C6\u7FA4\uFF08\u542B Bare Remote\u3001\u5206\u652F\u3001Stash \u53CA\u5DE5\u4F5C\u533A\u4FEE\u6539\uFF09\u3002`
      );
      notify(`\u771F\u5B9E Git \u6D4B\u8BD5\u5DE5\u4F5C\u533A\u5DF2\u5C31\u7EEA (${res.workspace.repos.length} \u4E2A\u4ED3\u5E93)`);
    } catch (err) {
      notify(`\u521D\u59CB\u5316\u771F\u5B9E\u5DE5\u4F5C\u533A\u5931\u8D25\uFF1A${err.message}`);
    } finally {
      setInitializingDemo(false);
    }
  };
  const handleDeleteWorkspace = async (wsId) => {
    try {
      const res = await gitBridge2.deleteWorkspace(wsId);
      setWorkspaces((prev) => {
        const next = prev.filter((w) => w.id !== wsId);
        if (activeWorkspaceId === wsId) {
          setActiveWorkspaceId(res.activeWorkspaceId ?? next[0]?.id ?? null);
          setActiveRepoId(null);
          setSelectedRepoIds([]);
          setBatchTasks([]);
        }
        return next;
      });
      notify("\u5DF2\u89E3\u7ED1\u5DE5\u4F5C\u533A");
    } catch (err) {
      notify(err.message);
    }
  };
  const handleInitGitInActiveWorkspace = async () => {
    if (!activeWorkspace) return;
    setInitializingGit(true);
    try {
      const res = await gitBridge2.initGitInWorkspace(activeWorkspace.id);
      upsertWorkspace(res.workspace);
      if (res.workspace.repos.length === 1) {
        setActiveRepoId(res.workspace.repos[0].id);
      }
      appendConsole(
        res.workspace.name,
        res.workspace.rootPath,
        res.cmdResult.command,
        res.cmdResult.stdout || "Initialized empty Git repository."
      );
      notify(`\u5DF2\u5728 ${res.workspace.rootPath} \u521D\u59CB\u5316 Git \u4ED3\u5E93`);
    } catch (err) {
      notify(`git init \u5931\u8D25\uFF1A${err.message}`);
    } finally {
      setInitializingGit(false);
    }
  };
  const handleChangeSyncInterval = async (sec) => {
    const clamped = Math.min(300, Math.max(60, Math.round(sec)));
    if (!activeWorkspace) return;
    try {
      const res = await gitBridge2.updateWorkspaceSettings(activeWorkspace.id, clamped);
      upsertWorkspace(res.workspace);
      notify(`\u5DF2\u5C06\u76D1\u542C\u4E0E\u81EA\u52A8\u540C\u6B65\u9891\u7387\u8BBE\u4E3A\u6BCF ${Math.round(clamped / 60)} \u5206\u949F\u4E00\u6B21`);
    } catch (err) {
      notify(`\u66F4\u65B0\u540C\u6B65\u9891\u7387\u5931\u8D25\uFF1A${err.message}`);
    }
  };
  const handleManualSyncAll = async () => {
    if (!activeWorkspace) {
      if (sessionScoped) {
        await syncSessionWorkspace(true);
      }
      return;
    }
    setIsSyncing(true);
    try {
      if (sessionScoped && (activeWorkspace.scope?.previewOnly || !activeWorkspace.repos.length)) {
        await syncSessionWorkspace(true);
        return;
      }
      const targets = selectedRepoIds.length ? selectedRepoIds : activeWorkspace.scope?.primaryRepoIds;
      const res = await gitBridge2.syncWorkspace(activeWorkspace.id, targets);
      if (activeWorkspace.id !== activeWorkspaceIdRef.current) return;
      upsertWorkspace(res.workspace);
      const count = targets?.length ?? res.workspace.repos.length;
      const message = res.failures.length ? `\u540C\u6B65\u6210\u529F ${count - res.failures.length} \u4E2A\uFF0C\u5931\u8D25 ${res.failures.length} \u4E2A\uFF08${res.failures.join("\u3001")}\uFF09` : `\u5DF2\u540C\u6B65 ${count} \u4E2A\u4ED3\u5E93\uFF0C\u5176\u4ED6\u4ED3\u5E93\u4EC5\u5237\u65B0\u672C\u5730\u72B6\u6001`;
      appendConsole("Workspace", activeWorkspace.rootPath, "git fetch --all --prune", message, res.failures.length ? 1 : 0);
      notify(message);
    } catch (err) {
      notify(`\u540C\u6B65\u5931\u8D25\uFF1A${err.message}`);
    } finally {
      setIsSyncing(false);
    }
  };
  const syncAllRef = (0, import_react14.useRef)(handleManualSyncAll);
  syncAllRef.current = handleManualSyncAll;
  (0, import_react14.useEffect)(() => {
    const onRefresh = (event) => {
      const origin = event.detail?.sessionId;
      if (!tabVisible || origin && origin !== sessionId) return;
      if (sessionScoped) void syncSessionWorkspace(true);
      else void syncAllRef.current();
    };
    window.addEventListener("dsh-git-workbench:refresh", onRefresh);
    return () => window.removeEventListener("dsh-git-workbench:refresh", onRefresh);
  }, [tabVisible, sessionId, sessionScoped, syncSessionWorkspace]);
  const handleQuickFetchRepo = async (repoId) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    setBusyAction({ repoId, kind: "fetch" });
    try {
      await runRealRepoAction(
        repoId,
        () => gitBridge2.fetchRepo(repoId),
        `${repo.name}: Fetch \u5B8C\u6210`
      );
    } finally {
      setBusyAction(
        (curr) => curr?.repoId === repoId && curr?.kind === "fetch" ? null : curr
      );
    }
  };
  const handleQuickPullRepo = async (repoId) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    setBusyAction({ repoId, kind: "pull" });
    try {
      await runRealRepoAction(
        repoId,
        () => gitBridge2.pullRepo(repoId, pullStrategy),
        (nextRepo) => nextRepo.health === "CONFLICT" ? `${nextRepo.name}: \u62C9\u53D6\u53D1\u751F\u51B2\u7A81\uFF0C\u8BF7\u5728\u51B2\u7A81\u89E3\u51B3\u5668\u5904\u7406` : `${nextRepo.name}: Pull \u5B8C\u6210`
      );
    } finally {
      setBusyAction(
        (curr) => curr?.repoId === repoId && curr?.kind === "pull" ? null : curr
      );
    }
  };
  const handleStartBatchPull = async () => {
    if (!activeWorkspace) return;
    const targets = activeWorkspace.repos.filter((r) => selectedRepoIds.includes(r.id));
    if (targets.length === 0) return;
    const effectiveConcurrency = Math.max(1, Math.min(12, batchConcurrency, targets.length));
    const startedAt = performance.now();
    setIsBatchRunning(true);
    setBatchTasks(
      targets.map((r) => ({
        repoId: r.id,
        repoName: r.name,
        branch: r.currentBranch,
        status: "queued",
        progress: 0,
        summary: "\u7B49\u5F85\u5E76\u53D1\u8C03\u5EA6...",
        cliOutput: ""
      }))
    );
    const markRunning = (repoId) => {
      setBatchTasks(
        (prev) => prev.map(
          (t) => t.repoId === repoId ? {
            ...t,
            status: "running",
            progress: 50,
            summary: `\u6B63\u5728\u5E76\u53D1\u6267\u884C git pull --${pullStrategy}...`
          } : t
        )
      );
    };
    const applyPullDone = (repo, cmdResult, status, summary, output) => {
      replaceRepoInWorkspaces(repo);
      recordCliResult(repo, cmdResult);
      const out = output ?? ([cmdResult.stdout, cmdResult.stderr].filter(Boolean).join("\n").trim() || "Already up to date.");
      const isConflict = status === "conflict" || repo.health === "CONFLICT" || /CONFLICT|could not apply|Automatic merge failed/i.test(out);
      const isUpToDate = status === "up-to-date" || cmdResult.exitCode === 0 && /Already up to date/i.test(out);
      const finalStatus = status ?? (cmdResult.exitCode === 0 ? isUpToDate ? "up-to-date" : "updated" : isConflict ? "conflict" : "error");
      const finalSummary = summary ?? (cmdResult.exitCode === 0 ? isUpToDate ? "\u5DF2\u662F\u6700\u65B0\u7248\u672C" : `\u5DF2\u6210\u529F\u62C9\u53D6\u6700\u65B0\u63D0\u4EA4 (${cmdResult.durationMs}ms)` : isConflict ? "\u5408\u5E76\u53D1\u751F\u51B2\u7A81\uFF0C\u9700\u5728 Git \u89C6\u56FE\u89E3\u51B3" : "\u62C9\u53D6\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B CLI \u8F93\u51FA");
      setBatchTasks(
        (prev) => prev.map(
          (t) => t.repoId === repo.id ? {
            ...t,
            status: finalStatus,
            progress: 100,
            summary: finalSummary,
            cliOutput: `> ${cmdResult.command}
${out}`
          } : t
        )
      );
    };
    let completed = false;
    try {
      await gitBridge2.batchPullStream(
        activeWorkspace.id,
        {
          repoIds: targets.map((t) => t.id),
          strategy: pullStrategy,
          concurrency: effectiveConcurrency
        },
        (ev) => {
          if (ev.type === "complete") completed = true;
          if (ev.type === "start") {
            markRunning(ev.repoId);
          } else if (ev.type === "done") {
            applyPullDone(ev.repo, ev.cmdResult, ev.status, ev.summary, ev.output);
          } else if (ev.type === "error") {
            setBatchTasks(
              (prev) => prev.map(
                (t) => t.repoId === ev.repoId ? {
                  ...t,
                  status: "error",
                  progress: 100,
                  summary: ev.error,
                  cliOutput: ev.error
                } : t
              )
            );
          }
        }
      );
      if (!completed) throw new Error("\u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u5237\u65B0\u6838\u5BF9\u6267\u884C\u7ED3\u679C\u3002");
    } catch (streamErr) {
      const message = streamErr.message;
      setBatchTasks((prev) => prev.map((t) => t.status === "queued" || t.status === "running" ? { ...t, status: "error", progress: 100, summary: message, cliOutput: message } : t));
      notify(`\u6279\u91CF\u62C9\u53D6\u4E2D\u65AD\uFF0C\u672A\u81EA\u52A8\u91CD\u8BD5\u3002\u8BF7\u5148\u6838\u5BF9\u4ED3\u5E93\u72B6\u6001\u3002${message}`);
      return;
    } finally {
      setIsBatchRunning(false);
    }
    const elapsedSec = ((performance.now() - startedAt) / 1e3).toFixed(1);
    notify(
      `\u5E76\u53D1\u6279\u91CF\u62C9\u53D6\u5B8C\u6210 (${targets.length} \u4E2A\u4ED3\u5E93 \xB7 ${effectiveConcurrency} \u5E76\u53D1 \xB7 ${elapsedSec}s)`
    );
  };
  const handleCheckoutBranch = async (repoId, branchName, remoteBranch) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    const existsLocal = repo.branches.some(
      (b) => b.kind === "local" && b.name === branchName
    );
    setBusyAction({ repoId, kind: "checkout" });
    try {
      await runRealRepoAction(
        repoId,
        () => gitBridge2.checkout(repoId, {
          branchName,
          createNew: !existsLocal && !remoteBranch,
          remoteBranch
        }),
        `${repo.name}: \u5DF2\u5207\u6362\u81F3\u5206\u652F ${branchName}`
      );
    } finally {
      setBusyAction(
        (curr) => curr?.repoId === repoId && curr?.kind === "checkout" ? null : curr
      );
    }
  };
  const handleBatchCheckout = async (repoIds, branchName, createNew) => {
    if (!activeWorkspace) return;
    try {
      const res = await gitBridge2.batchCheckout(activeWorkspace.id, {
        repoIds,
        branchName,
        createNew
      });
      upsertWorkspace(res.workspace);
      res.logs.forEach((l) => {
        appendConsole(
          l.repoName,
          l.cwd,
          l.command,
          [l.stdout, l.stderr].filter(Boolean).join("\n") || (l.exitCode === 0 ? "\u5DF2\u5207\u6362\u5206\u652F" : "\u5207\u6362\u5206\u652F\u5931\u8D25"),
          l.exitCode,
          l.durationMs
        );
      });
      const failed = res.logs.filter((l) => l.exitCode !== 0);
      notify(failed.length ? `\u68C0\u51FA ${branchName} \u6210\u529F ${res.logs.length - failed.length} \u4E2A\uFF0C\u5931\u8D25 ${failed.length} \u4E2A\uFF08${failed.map((l) => l.cwd).join("\u3001")}\uFF09` : `\u5DF2\u5728 ${res.logs.length} \u4E2A\u4ED3\u5E93\u6279\u91CF\u68C0\u51FA\u5206\u652F ${branchName}`);
    } catch (err) {
      notify(err.message);
    }
  };
  const handleStageFiles = async (repoId, filePaths, staged) => {
    if (filePaths.length === 0) return;
    await runRealRepoAction(
      repoId,
      () => filePaths.length === 1 ? gitBridge2.stageFile(repoId, filePaths[0], staged) : gitBridge2.stageAll(repoId, filePaths, staged),
      staged ? `\u5DF2\u6267\u884C git add \u6682\u5B58 ${filePaths.length} \u4E2A\u6587\u4EF6` : `\u5DF2\u53D6\u6D88\u6682\u5B58 ${filePaths.length} \u4E2A\u6587\u4EF6`
    );
  };
  const handleToggleHunkStage = async (repoId, fileId, hunkId) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    const hunk = file?.hunks.find((h) => h.id === hunkId);
    if (!repo || !file || !hunk) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.applyHunk(repoId, file.path, hunk, hunk.staged ? "unstage" : "stage")
    );
  };
  const handleRollbackFile = async (repoId, fileId) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.rollbackFile(repoId, file.path, file.type === "?"),
      `\u5DF2\u56DE\u6EDA\u6587\u4EF6\uFF1A${file.path}`
    );
  };
  const handleRollbackHunk = async (repoId, fileId, hunkId) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    const hunk = file?.hunks.find((h) => h.id === hunkId);
    if (!repo || !file || !hunk) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.applyHunk(repoId, file.path, hunk, "rollback"),
      "\u5DF2\u56DE\u6EDA\u6240\u9009\u4EE3\u7801\u5757 (Hunk)"
    );
  };
  const handleCreateChangelist = async (repoId, name) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.updateChangelist(repoId, { action: "create", name }),
      `\u5DF2\u521B\u5EFA Changelist\uFF1A${name}`
    );
  };
  const handleMoveToChangelist = async (repoId, fileId, changelistId) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.updateChangelist(repoId, {
        action: "move",
        filePath: file.path,
        changelistId
      })
    );
  };
  const handleCommit = async (repoId, message, amend, pushAfter, filePaths, selection) => {
    const res = await runRealRepoAction(
      repoId,
      () => gitBridge2.commit(repoId, message, amend, filePaths, selection),
      (nextRepo) => `\u5DF2${amend ? " Amend " : "\u63D0\u4EA4"}\u5230\u672C\u5730\u5206\u652F (${nextRepo.commits[0]?.shortHash ?? "HEAD"})`
    );
    const ok = Boolean(res && res.cmdResult.exitCode === 0);
    if (ok && pushAfter) {
      setPushModalRepoId(repoId);
    }
    return ok;
  };
  const handleShelveChangelist = async (repoId, changelistId, title, filePaths) => {
    const repo = findRepoById(repoId);
    const filesToShelve = filePaths && filePaths.length > 0 ? repo?.changes.filter((c) => filePaths.includes(c.path)) ?? [] : changelistId === "__ALL__" ? repo?.changes ?? [] : changelistId === "__STAGED__" ? repo?.changes.filter((c) => c.staged) ?? [] : repo?.changes.filter((c) => c.changelistId === changelistId) ?? [];
    if (!repo || filesToShelve.length === 0) return;
    const clName = changelistId === "__CHECKED__" || changelistId === "__STAGED__" || changelistId === "__ALL__" ? "Selected Changes" : repo.changelists.find((cl) => cl.id === changelistId)?.name ?? "Changes";
    await runRealRepoAction(
      repoId,
      () => gitBridge2.shelve(repoId, {
        title,
        changelistName: clName,
        filePaths: filesToShelve.map((f) => f.path)
      }),
      `\u5DF2\u5C06 ${filesToShelve.length} \u4E2A\u6587\u4EF6\u4FDD\u5B58\u4E3A\u79BB\u7EBF\u8865\u4E01\u81F3\u50A8\u85CF\u7BB1`
    );
  };
  const handleUnshelve = async (repoId, shelfId, keep = false) => {
    const repo = findRepoById(repoId);
    const shelf = repo?.shelves.find((s) => s.id === shelfId);
    if (!repo || !shelf) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.unshelve(repoId, shelfId, keep),
      keep ? `\u5DF2\u6062\u590D\u79BB\u7EBF\u8865\u4E01\u300C${shelf.title}\u300D\uFF08\u4FDD\u7559\u50A8\u85CF\u526F\u672C\uFF09` : `\u5DF2\u6062\u590D\u5E76\u79FB\u51FA\u79BB\u7EBF\u8865\u4E01\u300C${shelf.title}\u300D`
    );
  };
  const handleDeleteShelf = async (repoId, shelfId) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.deleteShelf(repoId, shelfId),
      "\u5DF2\u5220\u9664\u79BB\u7EBF\u8865\u4E01"
    );
  };
  const handleSaveStash = async (repoId, message, includeUntracked, filePaths) => {
    const repo = findRepoById(repoId);
    if (!repo || repo.changes.length === 0) return;
    const cleanPaths = filePaths && filePaths.length > 0 && filePaths.length < repo.changes.length ? filePaths : void 0;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.saveStash(repoId, message, includeUntracked, cleanPaths),
      cleanPaths ? `\u5DF2\u50A8\u85CF ${cleanPaths.length} \u4E2A\u6587\u4EF6\u81F3\u50A8\u85CF\u7BB1${message ? `\uFF1A${message}` : ""}` : `\u5DF2\u50A8\u85CF\u5168\u90E8\u53D8\u66F4\u81F3\u50A8\u85CF\u7BB1${message ? `\uFF1A${message}` : ""}`
    );
  };
  const handleApplyStash = async (repoId, stashId, pop) => {
    const repo = findRepoById(repoId);
    const stash = repo?.stashes.find((s) => s.id === stashId);
    if (!repo || !stash) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.applyStash(repoId, stash.ref, pop),
      pop ? `\u5DF2\u6062\u590D\u5E76\u5F39\u51FA ${stash.ref}` : `\u5DF2\u6062\u590D ${stash.ref}\uFF08\u4FDD\u7559\u50A8\u85CF\u526F\u672C\uFF09`
    );
  };
  const handleDropStash = async (repoId, stashId) => {
    const repo = findRepoById(repoId);
    const stash = repo?.stashes.find((s) => s.id === stashId);
    if (!repo || !stash) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.dropStash(repoId, stash.ref),
      `\u5DF2\u5220\u9664 ${stash.ref}`
    );
  };
  const handleResolveConflict = async (repoId, fileId, resolvedLines) => {
    const repo = findRepoById(repoId);
    const file = repo?.changes.find((c) => c.id === fileId);
    if (!repo || !file) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.resolveConflict(repoId, file.path, resolvedLines),
      `\u5DF2\u6807\u8BB0\u51B2\u7A81\u89E3\u51B3\u5E76\u6682\u5B58\uFF1A${file.path}`
    );
  };
  const handleCompleteMergeOrRebase = async (repoId) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.continueMergeOrRebase(repoId),
      `${repo.name}: \u5DF2\u5B8C\u6210\u5408\u5E76/\u53D8\u57FA`
    );
  };
  const handleAbortMergeOrRebase = async (repoId) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.abortMergeOrRebase(repoId),
      `${repo.name}: \u5DF2\u4E2D\u6B62\u5408\u5E76/\u53D8\u57FA\u5E76\u6062\u590D\u73B0\u573A`
    );
  };
  const handleCreateBranch = async (repoId, name, fromHash) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.checkout(repoId, { branchName: name, createNew: true, fromHash }),
      `\u5DF2\u521B\u5EFA\u5E76\u68C0\u51FA\u5206\u652F ${name}`
    );
  };
  const handleDeleteBranch = async (repoId, branchName, force = false) => {
    const repo = findRepoById(repoId);
    if (!repo || branchName === repo.currentBranch) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.deleteBranch(repoId, branchName, force),
      `\u5DF2${force ? "\u5F3A\u5236" : ""}\u5220\u9664\u672C\u5730\u5206\u652F ${branchName}`
    );
  };
  const handleMergeBranch = async (repoId, sourceBranch) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.mergeBranch(repoId, sourceBranch),
      (nextRepo) => nextRepo.health === "CONFLICT" ? `${nextRepo.name}: \u5408\u5E76\u53D1\u751F\u51B2\u7A81\uFF0C\u8BF7\u5728\u51B2\u7A81\u89E3\u51B3\u5668\u5904\u7406` : `\u5DF2\u5408\u5E76 ${sourceBranch} \u81F3 ${nextRepo.currentBranch}`
    );
  };
  const handleRebaseOntoBranch = async (repoId, targetBranch) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.rebaseBranch(repoId, targetBranch),
      (nextRepo) => nextRepo.health === "CONFLICT" ? `${nextRepo.name}: Rebase \u9047\u5230\u51B2\u7A81\uFF0C\u8BF7\u5728\u51B2\u7A81\u89E3\u51B3\u5668\u5904\u7406` : `\u5DF2\u5C06 ${nextRepo.currentBranch} \u53D8\u57FA\u81F3 ${targetBranch}`
    );
  };
  const handleCherryPick = async (repoId, commit) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.cherryPick(repoId, commit.hash),
      (nextRepo) => nextRepo.health === "CONFLICT" ? `${nextRepo.name}: Cherry-Pick \u5B58\u5728\u51B2\u7A81\uFF0C\u8BF7\u89E3\u51B3\u540E\u7EE7\u7EED` : `Cherry-Pick \u6210\u529F\uFF1A${commit.shortHash}`
    );
  };
  const handleExecuteInteractiveRebase = async (repoId, baseHash, items) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.interactiveRebase(repoId, baseHash, items),
      `Interactive Rebase \u5B8C\u6210\uFF1A\u5904\u7406\u4E86 ${items.length} \u6761\u63D0\u4EA4`
    );
  };
  const handleResetBranch = async (repoId, commit, mode) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.resetBranch(repoId, commit.hash, mode),
      `\u5DF2\u6267\u884C Reset --${mode} \u81F3 ${commit.shortHash}`
    );
  };
  const handleRevertCommit = async (repoId, commit) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.revertCommit(repoId, commit.hash),
      (nextRepo) => `\u5DF2\u751F\u6210 Revert \u63D0\u4EA4 (${nextRepo.commits[0]?.shortHash ?? "HEAD"})`
    );
  };
  const handleCreateTag = async (repoId, commitHash, tagName) => {
    await runRealRepoAction(
      repoId,
      () => gitBridge2.createTag(repoId, commitHash, tagName),
      `\u5DF2\u521B\u5EFA\u6807\u7B7E ${tagName}`
    );
  };
  const handleEditCommitMessage = async (repoId, commit, newSubject, newBody) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    const targetIdx = repo.commits.findIndex((c) => c.hash === commit.hash);
    const isHead = targetIdx === 0;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.reword(repoId, {
        commitHash: commit.hash,
        isHead,
        subject: newSubject,
        body: newBody
      }),
      (nextRepo) => nextRepo.behind > 0 ? `\u5DF2\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F (${nextRepo.commits[0]?.shortHash ?? "HEAD"})\uFF0C\u63A8\u9001\u8FDC\u7AEF\u65F6\u9700\u4F7F\u7528 Force Push` : `\u5DF2\u4FEE\u6539\u63D0\u4EA4\u4FE1\u606F`
    );
  };
  const handleConfirmPush = async (repoId, remoteName, targetBranch, setUpstream, forceWithLease) => {
    const repo = findRepoById(repoId);
    if (!repo) return;
    await runRealRepoAction(
      repoId,
      () => gitBridge2.pushRepo(repoId, {
        remoteName,
        targetBranch,
        setUpstream,
        forceWithLease
      }),
      forceWithLease ? `${repo.name}: Force Push \u6210\u529F (${remoteName}/${targetBranch})` : `${repo.name}: \u5DF2\u63A8\u9001\u81F3 ${remoteName}/${targetBranch}`
    );
  };
  const handleAddRemote = async (repoId, name, url) => {
    const res = await runRealRepoAction(
      repoId,
      () => gitBridge2.addRemote(repoId, name, url),
      `\u5DF2\u914D\u7F6E Remote: ${name}`
    );
    if (!res || res.cmdResult.exitCode !== 0) {
      throw new Error(res?.cmdResult.stderr || "\u914D\u7F6E Remote \u5931\u8D25");
    }
  };
  const handleLoadCommitDetails = async (repoId, commitHash) => {
    try {
      const res = await gitBridge2.fetchCommitFiles(repoId, commitHash);
      const files = Array.isArray(res?.files) ? res.files : [];
      setWorkspaces(
        (prev) => prev.map((ws) => ({
          ...ws,
          repos: ws.repos.map(
            (r) => r.id === repoId ? {
              ...r,
              commits: r.commits.map(
                (c) => c.hash === commitHash ? { ...c, files } : c
              )
            } : r
          )
        }))
      );
    } catch {
    }
  };
  const handleLoadCommitFileDiff = async (repoId, commitHash, filePath) => {
    try {
      const res = await gitBridge2.fetchCommitFileDiff(repoId, commitHash, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };
  const handleLoadStashFiles = async (repoId, stashIndex) => {
    try {
      const res = await gitBridge2.fetchStashFiles(repoId, stashIndex);
      const files = Array.isArray(res?.files) ? res.files : [];
      setWorkspaces(
        (prev) => prev.map((ws) => ({
          ...ws,
          repos: ws.repos.map(
            (r) => r.id === repoId ? {
              ...r,
              stashes: r.stashes.map(
                (st) => st.index === stashIndex ? { ...st, files } : st
              )
            } : r
          )
        }))
      );
    } catch {
    }
  };
  const handleLoadStashFileDiff = async (repoId, stashIndex, filePath) => {
    try {
      const res = await gitBridge2.fetchStashFileDiff(repoId, stashIndex, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };
  const handleLoadShelfFileDiff = async (repoId, shelfId, filePath) => {
    try {
      const res = await gitBridge2.fetchShelfFileDiff(repoId, shelfId, filePath);
      return Array.isArray(res?.hunks) ? res.hunks : [];
    } catch {
      return [];
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ContextMenuProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    "div",
    {
      className: embedded ? "dsh-git-workbench-root relative h-full w-full min-h-0 flex flex-col bg-[#1E1F22] text-[#DFE1E5] overflow-hidden" : "dsh-git-workbench-root h-screen w-screen flex flex-col bg-[#1E1F22] text-[#DFE1E5] overflow-hidden",
      children: [
        !activeWorkspace?.scope?.previewOnly && !initialLoading && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          TopBar,
          {
            workspaces,
            activeWorkspace,
            activeRepo,
            sessionScoped,
            autoSyncEnabled,
            syncIntervalSec,
            isSyncing,
            busyAction,
            onSelectWorkspace: handleSelectWorkspace,
            onOpenBindModal: () => setBindModalOpen(true),
            onDeleteWorkspace: handleDeleteWorkspace,
            onBackToBoard: () => setActiveRepoId(null),
            onSelectRepo: (repoId) => setActiveRepoId(repoId),
            onCheckoutBranch: handleCheckoutBranch,
            onToggleAutoSync: () => {
              setAutoSyncEnabled((v) => !v);
              notify(!autoSyncEnabled ? "\u5DF2\u5F00\u542F\u5B9E\u65F6\u6587\u4EF6\u76D1\u542C\u540C\u6B65" : "\u5DF2\u6682\u505C\u5B9E\u65F6\u76D1\u542C");
            },
            onChangeSyncInterval: handleChangeSyncInterval,
            onManualSyncAll: handleManualSyncAll,
            onOpenBatchPull: () => selectedRepoIds.length ? setBatchDrawerOpen(true) : notify("\u8BF7\u5148\u52FE\u9009\u4ED3\u5E93\uFF0C\u6216\u52FE\u9009\u5168\u9009\u6846\u3002"),
            onRepoQuickPull: handleQuickPullRepo,
            onRepoQuickPush: (repoId) => setPushModalRepoId(repoId)
          }
        ),
        !initialLoading && activeWorkspace?.scope && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          DirectoryBar,
          {
            workspace: activeWorkspace,
            onChange: onChangeRoots,
            busy: isBatchRunning || !!busyAction || isSyncing,
            selected: selectedRepoIds.length,
            onRefresh: () => void syncSessionWorkspace(true)
          }
        ),
        fileChoices.length > 0 && activeWorkspace && !activeWorkspace.scope?.previewOnly && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { "aria-label": "\u9009\u62E9\u6587\u4EF6\u6240\u5728\u4ED3\u5E93", className: "shrink-0 max-h-48 overflow-y-auto border-b border-[#43454A] bg-[#2B2D30] px-3 py-2 text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u591A\u4E2A\u4ED3\u5E93\u5B58\u5728\u540C\u540D\u6587\u4EF6\uFF0C\u8BF7\u9009\u62E9\u8981\u6253\u5F00\u7684\u6587\u4EF6" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "text-[#83ABFF] hover:underline", onClick: () => setFileChoices([]), children: "\u53D6\u6D88" })
          ] }),
          fileChoices.map((choice) => {
            const repo = activeWorkspace.repos.find((r) => r.id === choice.repoId);
            return repo && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                onClick: () => chooseFile(choice),
                className: "block w-full text-left text-[#83ABFF] hover:bg-[#383B40] break-all mt-1 p-1 rounded",
                children: joinRepoPath(repo.path, choice.relPath)
              },
              repo.id
            );
          })
        ] }),
        initialLoading ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex-1 flex flex-col items-center justify-center gap-3 text-xs text-[#9DA0A8]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#3574F0] animate-spin" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: sessionScoped ? "\u6B63\u5728\u8BC6\u522B\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A\u5E76\u626B\u63CF Git \u4ED3\u5E93..." : "\u6B63\u5728\u8FDE\u63A5\u672C\u5730 Git \u5F15\u64CE\u4E0E\u6587\u4EF6\u7CFB\u7EDF\u76D1\u542C..." })
        ] }) : !activeWorkspace ? sessionScoped ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex-1 overflow-y-auto p-6 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "w-full max-w-lg bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-4 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderGit2, { className: "w-5 h-5 text-[#548AF7]" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: "text-base font-semibold text-[#DFE1E5]", children: "\u7B49\u5F85\u8BC6\u522B\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-[#9DA0A8] leading-relaxed", children: "\u5F53\u524D\u4F1A\u8BDD\u5C1A\u672A\u63D0\u4F9B\u6709\u6548\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF0C\u5207\u6362\u6216\u8FDB\u5165\u5305\u542B\u672C\u5730\u76EE\u5F55\u7684\u4F1A\u8BDD\u540E\u5C06\u81EA\u52A8\u8F7D\u5165\u5BF9\u5E94 Git \u4ED3\u5E93\u3002" })
            ] })
          ] }),
          loadError && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "p-3 rounded bg-[#48272B]/60 border border-[#F75464]/40 text-xs text-[#F75464]", children: loadError }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => void syncSessionWorkspace(true),
              className: "w-full h-9 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u91CD\u65B0\u8BC6\u522B\u5F53\u524D\u4F1A\u8BDD\u76EE\u5F55" })
              ]
            }
          )
        ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex-1 overflow-y-auto p-6 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "w-full max-w-xl bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-5 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderGit2, { className: "w-5 h-5 text-[#548AF7]" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: "text-base font-semibold text-[#DFE1E5]", children: "\u5C1A\u672A\u7ED1\u5B9A\u672C\u5730 Git \u5DE5\u4F5C\u533A" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-[#9DA0A8] leading-relaxed", children: "\u901A\u8FC7\u771F\u5B9E Git CLI \u4E0E\u6587\u4EF6\u7CFB\u7EDF\u5B9E\u65F6\u76D1\u542C\u7BA1\u7406\u591A\u4E2A\u672C\u5730\u4ED3\u5E93\uFF1A\u652F\u6301\u9010\u4EE3\u7801\u5757 (Hunk) \u6682\u5B58\u4E0E\u56DE\u6EDA\u3001Commit Amend\u3001\u4FEE\u6539\u5386\u53F2\u63D0\u4EA4\u4FE1\u606F\u3001\u4EA4\u4E92\u5F0F Rebase\u3001Shelf / Stash\u3001\u4E09\u65B9\u51B2\u7A81\u89E3\u51B3\u4E0E\u63A8\u9001\u65B0\u5EFA\u8FDC\u7A0B\u5206\u652F\u3002" })
            ] })
          ] }),
          loadError && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "p-3 rounded bg-[#48272B]/60 border border-[#F75464]/40 flex items-center justify-between gap-3 text-xs text-[#F75464]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: loadError }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => void loadWorkspaces(true),
                className: "h-7 px-2.5 rounded bg-[#1E1F22] border border-[#F75464]/40 text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer shrink-0",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RefreshCw, { className: "w-3 h-3" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u91CD\u8BD5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => setBindModalOpen(true),
                className: "w-full h-10 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderSearch, { className: "w-4 h-4" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u7ED1\u5B9A\u672C\u5730\u76EE\u5F55 / \u6D4F\u89C8\u6587\u4EF6\u5939" })
                ]
              }
            ),
            environment && (environment.cwdIsGitRepo || environment.cwdHasGitRepos) && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                disabled: quickBindingCwd,
                onClick: () => void handleQuickBindCwd(),
                className: "w-full h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#3574F0]/50 text-xs text-[#DFE1E5] flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  quickBindingCwd ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-[#548AF7]" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderGit2, { className: "w-3.5 h-3.5 text-[#548AF7]" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "truncate", children: [
                    "\u4E00\u952E\u626B\u63CF\u5E76\u7ED1\u5B9A\u5F53\u524D\u76EE\u5F55 (",
                    environment.cwd,
                    ")"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                disabled: initializingDemo,
                onClick: () => void handleInitDemoWorkspace(),
                className: "w-full h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#393B40] text-xs text-[#9DA0A8] hover:text-[#DFE1E5] flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  initializingDemo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-[#E0A545]" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#E0A545]" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u521D\u59CB\u5316\u672C\u5730\u771F\u5B9E Git \u6D4B\u8BD5\u5DE5\u4F5C\u533A (\u81EA\u52A8\u521B\u5EFA Bare Remote \u4E0E\u514B\u9686)" })
                ]
              }
            )
          ] }),
          environment && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "pt-2 border-t border-[#393B40] text-[11px] font-mono text-[#6F737A] flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "truncate", children: [
              "\u5F53\u524D\u76EE\u5F55: ",
              environment.cwd
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: environment.gitVersion })
          ] })
        ] }) }) : activeWorkspace.scope?.previewOnly ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "p-4 overflow-auto text-xs text-[#DFE1E5] space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: "\u5F53\u524D\u4EC5\u80FD\u786E\u8BA4\u5DE5\u4F5C\u533A\u6216\u8D77\u59CB\u76EE\u5F55\u3002\u6253\u5F00\u4F1A\u8BDD\u5E76\u5237\u65B0\u540E\u53EF\u64CD\u4F5C\u4ED3\u5E93\u3002" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "break-all text-[#9DA0A8]", children: activeWorkspace.rootPath }),
          activeWorkspace.repos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "break-all", children: [
            repo.path,
            " \xB7 ",
            repo.currentBranch
          ] }, repo.id))
        ] }) : activeWorkspace.repos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex-1 overflow-y-auto p-6 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "w-full max-w-lg bg-[#2B2D30] border border-[#393B40] rounded-lg p-6 space-y-4 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-10 h-10 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderGit2, { className: "w-5 h-5 text-[#548AF7]" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-1 min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: "text-base font-semibold text-[#DFE1E5]", children: "\u5F53\u524D\u5DE5\u4F5C\u533A\u672A\u68C0\u6D4B\u5230 Git \u4ED3\u5E93" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs font-mono text-[#9DA0A8] break-all", children: activeWorkspace.rootPath }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-[#868A91] leading-relaxed", children: "\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u5F53\u524D\u4F1A\u8BDD\u6240\u5728\u76EE\u5F55\uFF0C\u4F46\u8BE5\u76EE\u5F55\u53CA\u5176\u5B50\u76EE\u5F55\u5185\u5C1A\u672A\u5305\u542B `.git` \u4ED3\u5E93\u3002\u4F60\u53EF\u4EE5\u76F4\u63A5\u521D\u59CB\u5316\u4ED3\u5E93\uFF0C\u6216\u5207\u6362\u81F3\u5305\u542B Git \u4ED3\u5E93\u7684\u4F1A\u8BDD\u3002" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-col sm:flex-row gap-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                disabled: initializingGit,
                onClick: () => void handleInitGitInActiveWorkspace(),
                className: "flex-1 h-9 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-60 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  initializingGit ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(FolderGit2, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u5728\u6B64\u76EE\u5F55\u521D\u59CB\u5316 Git \u4ED3\u5E93" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => void handleManualSyncAll(),
                className: "h-9 px-4 rounded bg-[#1E1F22] hover:bg-[#323438] border border-[#393B40] text-xs text-[#DFE1E5] flex items-center justify-center gap-1.5 cursor-pointer",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isSyncing ? "animate-spin text-[#3574F0]" : ""}` }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u91CD\u65B0\u626B\u63CF" })
                ]
              }
            )
          ] })
        ] }) }) : activeRepo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          PyCharmGitWorkbench,
          {
            repo: activeRepo,
            consoleLogs,
            onStageFiles: handleStageFiles,
            onToggleHunkStage: handleToggleHunkStage,
            onRollbackFile: handleRollbackFile,
            onRollbackHunk: handleRollbackHunk,
            onCreateChangelist: handleCreateChangelist,
            onMoveToChangelist: handleMoveToChangelist,
            onCommit: handleCommit,
            onShelveChangelist: handleShelveChangelist,
            onUnshelve: handleUnshelve,
            onDeleteShelf: handleDeleteShelf,
            onSaveStash: handleSaveStash,
            onApplyStash: handleApplyStash,
            onDropStash: handleDropStash,
            onResolveConflict: handleResolveConflict,
            onCompleteMergeOrRebase: handleCompleteMergeOrRebase,
            onAbortMergeOrRebase: handleAbortMergeOrRebase,
            onCheckoutBranch: handleCheckoutBranch,
            onCreateBranch: handleCreateBranch,
            onDeleteBranch: handleDeleteBranch,
            onMergeBranch: handleMergeBranch,
            onRebaseOntoBranch: handleRebaseOntoBranch,
            onCherryPick: handleCherryPick,
            onExecuteInteractiveRebase: handleExecuteInteractiveRebase,
            onResetBranch: handleResetBranch,
            onRevertCommit: handleRevertCommit,
            onCreateTag: handleCreateTag,
            onEditCommitMessage: handleEditCommitMessage,
            onOpenPushModal: (repoId) => setPushModalRepoId(repoId),
            onLoadCommitDetails: handleLoadCommitDetails,
            onLoadCommitFileDiff: handleLoadCommitFileDiff,
            onLoadStashFiles: handleLoadStashFiles,
            onLoadStashFileDiff: handleLoadStashFileDiff,
            onLoadShelfFileDiff: handleLoadShelfFileDiff,
            onOpenSourceFile: handleOpenSourceFile,
            onNotify: notify,
            focusFileRequest: focusFileRequest && focusFileRequest.repoId === activeRepo.id ? focusFileRequest : null,
            persistKey: `${scopeKey}::${activeRepo.id}`
          },
          activeRepo.id
        ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          MultiRepoBoard,
          {
            workspace: activeWorkspace,
            selectedRepoIds,
            busyAction,
            onToggleSelectRepo: (repoId) => setSelectedRepoIds(
              (prev) => prev.includes(repoId) ? prev.filter((id) => id !== repoId) : [...prev, repoId]
            ),
            onToggleSelectAll: (ids) => setSelectedRepoIds(ids),
            onOpenRepoDetail: (repoId) => setActiveRepoId(repoId),
            onQuickFetchRepo: handleQuickFetchRepo,
            onQuickPullRepo: handleQuickPullRepo,
            onOpenPushModal: (repoId) => setPushModalRepoId(repoId),
            onOpenBatchPull: () => selectedRepoIds.length ? setBatchDrawerOpen(true) : notify("\u8BF7\u5148\u52FE\u9009\u4ED3\u5E93\uFF0C\u6216\u52FE\u9009\u5168\u9009\u6846\u3002"),
            onBatchCheckout: handleBatchCheckout,
            onCheckoutSingleBranch: handleCheckoutBranch,
            onNotify: notify,
            persistKey: `${scopeKey}::${activeWorkspace.id}`
          }
        ),
        !sessionScoped && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          WorkspaceBindModal,
          {
            isOpen: bindModalOpen,
            defaultRootPath: environment?.cwd || environment?.homeDir || "",
            onClose: () => setBindModalOpen(false),
            onBindWorkspace: handleBindWorkspace,
            onInitDemoWorkspace: handleInitDemoWorkspace
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          PushBranchModal,
          {
            isOpen: !!pushModalRepo,
            repo: pushModalRepo,
            onClose: () => setPushModalRepoId(null),
            onConfirmPush: handleConfirmPush,
            onAddRemote: handleAddRemote
          }
        ),
        activeWorkspace && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          BatchPullDrawer,
          {
            isOpen: batchDrawerOpen,
            repos: activeWorkspace.repos,
            selectedRepoIds,
            tasks: batchTasks,
            isRunning: isBatchRunning,
            strategy: pullStrategy,
            concurrency: batchConcurrency,
            onChangeStrategy: setPullStrategy,
            onChangeConcurrency: setBatchConcurrency,
            onStartBatchPull: handleStartBatchPull,
            onClose: () => setBatchDrawerOpen(false),
            onOpenRepoConflict: (repoId) => {
              setBatchDrawerOpen(false);
              setActiveRepoId(repoId);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          SourceFilePreviewModal,
          {
            bridge: gitBridge2,
            isOpen: !!sourcePreview,
            repoId: sourcePreview?.repoId ?? null,
            repoName: sourcePreview?.repoName ?? "",
            filePath: sourcePreview?.filePath ?? null,
            refHash: sourcePreview?.refHash,
            highlightLine: sourcePreview?.line,
            onClose: () => setSourcePreview(null)
          }
        ),
        toast && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "div",
          {
            className: embedded ? "absolute bottom-3 right-3 z-50 px-3.5 py-2 rounded bg-[#2B2D30] border border-[#3574F0] shadow-xl text-xs text-[#DFE1E5]" : "fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded bg-[#2B2D30] border border-[#3574F0] shadow-xl text-xs text-[#DFE1E5]",
            children: toast
          }
        )
      ]
    }
  ) });
}
function DirectoryBar({ workspace, busy, selected, onChange, onRefresh }) {
  const scope = workspace.scope;
  const [expanded, setExpanded] = (0, import_react14.useState)(false);
  if (!scope.extraPaths.length && !scope.warning && !scope.previewOnly) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "shrink-0 border-b border-[#393B40] bg-[#252629] text-xs text-[#DFE1E5] px-3 py-2 max-h-[36%] overflow-auto", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
      scope.extraPaths.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "inline-flex items-center gap-1.5 cursor-pointer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            type: "checkbox",
            checked: scope.included,
            disabled: busy,
            onChange: (e) => onChange(e.target.checked),
            className: "accent-[#3574F0]"
          }
        ),
        "\u5305\u542B\u5DE5\u4F5C\u533A\u5176\u4ED6\u76EE\u5F55 (",
        scope.extraPaths.length,
        ")"
      ] }),
      scope.previewOnly && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "text-[#E2B761]", children: "\u4EC5\u9884\u89C8" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "button",
        {
          type: "button",
          onClick: () => setExpanded((v) => !v),
          "aria-expanded": expanded,
          className: "text-[#83ABFF] hover:underline cursor-pointer",
          children: expanded ? "\u6536\u8D77\u76EE\u5F55" : "\u67E5\u770B\u76EE\u5F55"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", onClick: onRefresh, disabled: busy, className: "ml-auto text-[#83ABFF] hover:underline cursor-pointer", children: "\u91CD\u65B0\u626B\u63CF" })
    ] }),
    scope.included && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "mt-1 text-[11px] text-[#ADB0B7]", children: [
      "\u81EA\u52A8\u540C\u6B65\u4EC5\u9650\u5F53\u524D\u76EE\u5F55\u3002",
      selected ? `\u624B\u52A8\u540C\u6B65\u5DF2\u9009 ${selected} \u4E2A\u4ED3\u5E93\u3002` : "\u52FE\u9009\u540E\u53EF\u540C\u6B65\u5176\u4ED6\u4ED3\u5E93\u3002"
    ] }),
    scope.warning && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "mt-1 text-[#E2B761]", children: scope.warning }),
    scope.unavailable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "mt-1 text-[#E2B761]", children: [
      "\u5DF2\u8DF3\u8FC7 ",
      scope.unavailable.length,
      " \u4E2A\u4E0D\u53EF\u7528\u76EE\u5F55"
    ] }),
    expanded && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("ul", { className: "mt-2 space-y-1 break-all", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { children: [
        scope.previewOnly ? "\u9884\u89C8" : "\u5F53\u524D",
        " \xB7 ",
        workspace.rootPath
      ] }),
      scope.extraPaths.map((dir) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: "text-[#ADB0B7]", children: [
        scope.unavailable.includes(dir) ? "\u4E0D\u53EF\u7528" : scope.included ? "\u5DF2\u5305\u542B" : "\u672A\u5305\u542B",
        " \xB7 ",
        dir
      ] }, dir))
    ] })
  ] });
}
function SessionWorkbench(props) {
  const [include, setInclude] = (0, import_react14.useState)(false);
  const scopeKey = JSON.stringify([
    props.apiBase,
    props.sessionId,
    props.sessionWorkspaceId,
    props.sessionCwd,
    props.sessionWorkspaceRevision,
    include
  ]);
  if (props.embedded && (props.sessionRemote || !props.sessionId)) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-git-workbench-root p-4 text-xs", children: props.sessionRemote ? "\u6B64\u4F1A\u8BDD\u4F7F\u7528\u5176\u4ED6\u6267\u884C\u4E3B\u673A\uFF0C\u5DF2\u505C\u7528\u672C\u673A Git \u64CD\u4F5C\u3002" : "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u672C\u5730\u4F1A\u8BDD\u3002" });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    DshGitWorkbenchAppInner,
    {
      ...props,
      scopeKey,
      includeExtraRoots: include,
      onChangeRoots: setInclude
    },
    scopeKey
  );
}
function DshGitWorkbenchApp(props) {
  const resetKey = JSON.stringify([props.apiBase, props.sessionId, props.sessionWorkspaceId, props.sessionCwd, props.sessionRemote]);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(WorkbenchErrorBoundary, { embedded: Boolean(props.embedded), resetKey, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SessionWorkbench, { ...props }, resetKey) });
}

// dsh-scoped-css:src/dsh/client.css
var client_default = '.dsh-git-workbench-root{--font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;--color-black: #000;--color-white: #fff;--spacing: .25rem;--container-md: 28rem;--container-lg: 32rem;--container-xl: 36rem;--container-2xl: 42rem;--container-3xl: 48rem;--container-5xl: 64rem;--text-xs: .75rem;--text-xs--line-height: calc(1 / .75);--text-sm: .875rem;--text-sm--line-height: calc(1.25 / .875);--text-base: 1rem;--text-base--line-height: 1.5 ;--font-weight-medium: 500;--font-weight-semibold: 600;--tracking-tight: -.025em;--leading-tight: 1.25;--leading-snug: 1.375;--leading-relaxed: 1.625;--radius-md: .375rem;--radius-lg: .5rem;--animate-spin: spin 1s linear infinite;--default-transition-duration: .15s;--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1)}.dsh-git-workbench-root.pointer-events-none,.dsh-git-workbench-root .pointer-events-none{pointer-events:none}.dsh-git-workbench-root.visible,.dsh-git-workbench-root .visible{visibility:visible}.dsh-git-workbench-root.absolute,.dsh-git-workbench-root .absolute{position:absolute}.dsh-git-workbench-root.fixed,.dsh-git-workbench-root .fixed{position:fixed}.dsh-git-workbench-root.relative,.dsh-git-workbench-root .relative{position:relative}.dsh-git-workbench-root.static,.dsh-git-workbench-root .static{position:static}.dsh-git-workbench-root.sticky,.dsh-git-workbench-root .sticky{position:sticky}.dsh-git-workbench-root.inset-0,.dsh-git-workbench-root .inset-0{inset:0}.dsh-git-workbench-root.inset-y-0,.dsh-git-workbench-root .inset-y-0{inset-block:0px}.dsh-git-workbench-root.top-0,.dsh-git-workbench-root .top-0{top:0}.dsh-git-workbench-root.top-1\\/2,.dsh-git-workbench-root .top-1\\/2{top:50%}.dsh-git-workbench-root.top-7,.dsh-git-workbench-root .top-7{top:calc(var(--spacing) * 7)}.dsh-git-workbench-root.top-9,.dsh-git-workbench-root .top-9{top:calc(var(--spacing) * 9)}.dsh-git-workbench-root.right-0,.dsh-git-workbench-root .right-0{right:0}.dsh-git-workbench-root.right-3,.dsh-git-workbench-root .right-3{right:calc(var(--spacing) * 3)}.dsh-git-workbench-root.right-4,.dsh-git-workbench-root .right-4{right:calc(var(--spacing) * 4)}.dsh-git-workbench-root.bottom-3,.dsh-git-workbench-root .bottom-3{bottom:calc(var(--spacing) * 3)}.dsh-git-workbench-root.bottom-4,.dsh-git-workbench-root .bottom-4{bottom:calc(var(--spacing) * 4)}.dsh-git-workbench-root.bottom-7,.dsh-git-workbench-root .bottom-7{bottom:calc(var(--spacing) * 7)}.dsh-git-workbench-root.left-0,.dsh-git-workbench-root .left-0{left:0}.dsh-git-workbench-root.left-2,.dsh-git-workbench-root .left-2{left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.left-2\\.5,.dsh-git-workbench-root .left-2\\.5{left:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.z-10,.dsh-git-workbench-root .z-10{z-index:10}.dsh-git-workbench-root.z-20,.dsh-git-workbench-root .z-20{z-index:20}.dsh-git-workbench-root.z-30,.dsh-git-workbench-root .z-30{z-index:30}.dsh-git-workbench-root.z-40,.dsh-git-workbench-root .z-40{z-index:40}.dsh-git-workbench-root.z-50,.dsh-git-workbench-root .z-50{z-index:50}.dsh-git-workbench-root.mx-1,.dsh-git-workbench-root .mx-1{margin-inline:var(--spacing)}.dsh-git-workbench-root.mx-3,.dsh-git-workbench-root .mx-3{margin-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.my-1,.dsh-git-workbench-root .my-1{margin-block:var(--spacing)}.dsh-git-workbench-root.mt-0\\.5,.dsh-git-workbench-root .mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.dsh-git-workbench-root.mt-1,.dsh-git-workbench-root .mt-1{margin-top:var(--spacing)}.dsh-git-workbench-root.mt-1\\.5,.dsh-git-workbench-root .mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mt-2,.dsh-git-workbench-root .mt-2{margin-top:calc(var(--spacing) * 2)}.dsh-git-workbench-root.mr-0\\.5,.dsh-git-workbench-root .mr-0\\.5{margin-right:calc(var(--spacing) * .5)}.dsh-git-workbench-root.mr-1,.dsh-git-workbench-root .mr-1{margin-right:var(--spacing)}.dsh-git-workbench-root.mr-1\\.5,.dsh-git-workbench-root .mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mb-1\\.5,.dsh-git-workbench-root .mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mb-2,.dsh-git-workbench-root .mb-2{margin-bottom:calc(var(--spacing) * 2)}.dsh-git-workbench-root.ml-1,.dsh-git-workbench-root .ml-1{margin-left:var(--spacing)}.dsh-git-workbench-root.ml-1\\.5,.dsh-git-workbench-root .ml-1\\.5{margin-left:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.ml-2,.dsh-git-workbench-root .ml-2{margin-left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.ml-auto,.dsh-git-workbench-root .ml-auto{margin-left:auto}.dsh-git-workbench-root.block,.dsh-git-workbench-root .block{display:block}.dsh-git-workbench-root.flex,.dsh-git-workbench-root .flex{display:flex}.dsh-git-workbench-root.grid,.dsh-git-workbench-root .grid{display:grid}.dsh-git-workbench-root.hidden,.dsh-git-workbench-root .hidden{display:none}.dsh-git-workbench-root.inline,.dsh-git-workbench-root .inline{display:inline}.dsh-git-workbench-root.inline-flex,.dsh-git-workbench-root .inline-flex{display:inline-flex}.dsh-git-workbench-root.h-0\\.5,.dsh-git-workbench-root .h-0\\.5{height:calc(var(--spacing) * .5)}.dsh-git-workbench-root.h-1,.dsh-git-workbench-root .h-1{height:var(--spacing)}.dsh-git-workbench-root.h-3,.dsh-git-workbench-root .h-3{height:calc(var(--spacing) * 3)}.dsh-git-workbench-root.h-3\\.5,.dsh-git-workbench-root .h-3\\.5{height:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.h-4,.dsh-git-workbench-root .h-4{height:calc(var(--spacing) * 4)}.dsh-git-workbench-root.h-5,.dsh-git-workbench-root .h-5{height:calc(var(--spacing) * 5)}.dsh-git-workbench-root.h-6,.dsh-git-workbench-root .h-6{height:calc(var(--spacing) * 6)}.dsh-git-workbench-root.h-7,.dsh-git-workbench-root .h-7{height:calc(var(--spacing) * 7)}.dsh-git-workbench-root.h-8,.dsh-git-workbench-root .h-8{height:calc(var(--spacing) * 8)}.dsh-git-workbench-root.h-9,.dsh-git-workbench-root .h-9{height:calc(var(--spacing) * 9)}.dsh-git-workbench-root.h-10,.dsh-git-workbench-root .h-10{height:calc(var(--spacing) * 10)}.dsh-git-workbench-root.h-\\[84vh\\],.dsh-git-workbench-root .h-\\[84vh\\]{height:84vh}.dsh-git-workbench-root.h-full,.dsh-git-workbench-root .h-full{height:100%}.dsh-git-workbench-root.h-screen,.dsh-git-workbench-root .h-screen{height:100vh}.dsh-git-workbench-root.max-h-36,.dsh-git-workbench-root .max-h-36{max-height:calc(var(--spacing) * 36)}.dsh-git-workbench-root.max-h-40,.dsh-git-workbench-root .max-h-40{max-height:calc(var(--spacing) * 40)}.dsh-git-workbench-root.max-h-48,.dsh-git-workbench-root .max-h-48{max-height:calc(var(--spacing) * 48)}.dsh-git-workbench-root.max-h-64,.dsh-git-workbench-root .max-h-64{max-height:calc(var(--spacing) * 64)}.dsh-git-workbench-root.max-h-72,.dsh-git-workbench-root .max-h-72{max-height:calc(var(--spacing) * 72)}.dsh-git-workbench-root.max-h-\\[36\\%\\],.dsh-git-workbench-root .max-h-\\[36\\%\\]{max-height:36%}.dsh-git-workbench-root.max-h-\\[48\\%\\],.dsh-git-workbench-root .max-h-\\[48\\%\\]{max-height:48%}.dsh-git-workbench-root.max-h-\\[52\\%\\],.dsh-git-workbench-root .max-h-\\[52\\%\\]{max-height:52%}.dsh-git-workbench-root.max-h-\\[85vh\\],.dsh-git-workbench-root .max-h-\\[85vh\\]{max-height:85vh}.dsh-git-workbench-root.max-h-\\[92vh\\],.dsh-git-workbench-root .max-h-\\[92vh\\]{max-height:92vh}.dsh-git-workbench-root.min-h-0,.dsh-git-workbench-root .min-h-0{min-height:0px}.dsh-git-workbench-root.min-h-\\[140px\\],.dsh-git-workbench-root .min-h-\\[140px\\]{min-height:140px}.dsh-git-workbench-root.min-h-\\[180px\\],.dsh-git-workbench-root .min-h-\\[180px\\]{min-height:180px}.dsh-git-workbench-root.w-1,.dsh-git-workbench-root .w-1{width:var(--spacing)}.dsh-git-workbench-root.w-3,.dsh-git-workbench-root .w-3{width:calc(var(--spacing) * 3)}.dsh-git-workbench-root.w-3\\.5,.dsh-git-workbench-root .w-3\\.5{width:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.w-4,.dsh-git-workbench-root .w-4{width:calc(var(--spacing) * 4)}.dsh-git-workbench-root.w-5,.dsh-git-workbench-root .w-5{width:calc(var(--spacing) * 5)}.dsh-git-workbench-root.w-6,.dsh-git-workbench-root .w-6{width:calc(var(--spacing) * 6)}.dsh-git-workbench-root.w-7,.dsh-git-workbench-root .w-7{width:calc(var(--spacing) * 7)}.dsh-git-workbench-root.w-8,.dsh-git-workbench-root .w-8{width:calc(var(--spacing) * 8)}.dsh-git-workbench-root.w-10,.dsh-git-workbench-root .w-10{width:calc(var(--spacing) * 10)}.dsh-git-workbench-root.w-12,.dsh-git-workbench-root .w-12{width:calc(var(--spacing) * 12)}.dsh-git-workbench-root.w-14,.dsh-git-workbench-root .w-14{width:calc(var(--spacing) * 14)}.dsh-git-workbench-root.w-16,.dsh-git-workbench-root .w-16{width:calc(var(--spacing) * 16)}.dsh-git-workbench-root.w-24,.dsh-git-workbench-root .w-24{width:calc(var(--spacing) * 24)}.dsh-git-workbench-root.w-28,.dsh-git-workbench-root .w-28{width:calc(var(--spacing) * 28)}.dsh-git-workbench-root.w-32,.dsh-git-workbench-root .w-32{width:calc(var(--spacing) * 32)}.dsh-git-workbench-root.w-36,.dsh-git-workbench-root .w-36{width:calc(var(--spacing) * 36)}.dsh-git-workbench-root.w-44,.dsh-git-workbench-root .w-44{width:calc(var(--spacing) * 44)}.dsh-git-workbench-root.w-52,.dsh-git-workbench-root .w-52{width:calc(var(--spacing) * 52)}.dsh-git-workbench-root.w-60,.dsh-git-workbench-root .w-60{width:calc(var(--spacing) * 60)}.dsh-git-workbench-root.w-64,.dsh-git-workbench-root .w-64{width:calc(var(--spacing) * 64)}.dsh-git-workbench-root.w-\\[280px\\],.dsh-git-workbench-root .w-\\[280px\\]{width:280px}.dsh-git-workbench-root.w-\\[290px\\],.dsh-git-workbench-root .w-\\[290px\\]{width:290px}.dsh-git-workbench-root.w-\\[340px\\],.dsh-git-workbench-root .w-\\[340px\\]{width:340px}.dsh-git-workbench-root.w-\\[460px\\],.dsh-git-workbench-root .w-\\[460px\\]{width:460px}.dsh-git-workbench-root.w-full,.dsh-git-workbench-root .w-full{width:100%}.dsh-git-workbench-root.w-screen,.dsh-git-workbench-root .w-screen{width:100vw}.dsh-git-workbench-root.max-w-2xl,.dsh-git-workbench-root .max-w-2xl{max-width:var(--container-2xl)}.dsh-git-workbench-root.max-w-3xl,.dsh-git-workbench-root .max-w-3xl{max-width:var(--container-3xl)}.dsh-git-workbench-root.max-w-5xl,.dsh-git-workbench-root .max-w-5xl{max-width:var(--container-5xl)}.dsh-git-workbench-root.max-w-\\[70px\\],.dsh-git-workbench-root .max-w-\\[70px\\]{max-width:70px}.dsh-git-workbench-root.max-w-\\[130px\\],.dsh-git-workbench-root .max-w-\\[130px\\]{max-width:130px}.dsh-git-workbench-root.max-w-\\[140px\\],.dsh-git-workbench-root .max-w-\\[140px\\]{max-width:140px}.dsh-git-workbench-root.max-w-\\[160px\\],.dsh-git-workbench-root .max-w-\\[160px\\]{max-width:160px}.dsh-git-workbench-root.max-w-\\[260px\\],.dsh-git-workbench-root .max-w-\\[260px\\]{max-width:260px}.dsh-git-workbench-root.max-w-\\[280px\\],.dsh-git-workbench-root .max-w-\\[280px\\]{max-width:280px}.dsh-git-workbench-root.max-w-\\[300px\\],.dsh-git-workbench-root .max-w-\\[300px\\]{max-width:300px}.dsh-git-workbench-root.max-w-\\[360px\\],.dsh-git-workbench-root .max-w-\\[360px\\]{max-width:360px}.dsh-git-workbench-root.max-w-\\[calc\\(100vw-24px\\)\\],.dsh-git-workbench-root .max-w-\\[calc\\(100vw-24px\\)\\]{max-width:calc(100vw - 24px)}.dsh-git-workbench-root.max-w-full,.dsh-git-workbench-root .max-w-full{max-width:100%}.dsh-git-workbench-root.max-w-lg,.dsh-git-workbench-root .max-w-lg{max-width:var(--container-lg)}.dsh-git-workbench-root.max-w-md,.dsh-git-workbench-root .max-w-md{max-width:var(--container-md)}.dsh-git-workbench-root.max-w-xl,.dsh-git-workbench-root .max-w-xl{max-width:var(--container-xl)}.dsh-git-workbench-root.min-w-0,.dsh-git-workbench-root .min-w-0{min-width:0px}.dsh-git-workbench-root.min-w-\\[140px\\],.dsh-git-workbench-root .min-w-\\[140px\\]{min-width:140px}.dsh-git-workbench-root.min-w-\\[180px\\],.dsh-git-workbench-root .min-w-\\[180px\\]{min-width:180px}.dsh-git-workbench-root.min-w-\\[200px\\],.dsh-git-workbench-root .min-w-\\[200px\\]{min-width:200px}.dsh-git-workbench-root.min-w-\\[600px\\],.dsh-git-workbench-root .min-w-\\[600px\\]{min-width:600px}.dsh-git-workbench-root.min-w-full,.dsh-git-workbench-root .min-w-full{min-width:100%}.dsh-git-workbench-root.flex-1,.dsh-git-workbench-root .flex-1{flex:1}.dsh-git-workbench-root.shrink-0,.dsh-git-workbench-root .shrink-0{flex-shrink:0}.dsh-git-workbench-root.border-collapse,.dsh-git-workbench-root .border-collapse{border-collapse:collapse}.dsh-git-workbench-root.-translate-y-1\\/2,.dsh-git-workbench-root .-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.dsh-git-workbench-root.animate-spin,.dsh-git-workbench-root .animate-spin{animation:var(--animate-spin)}.dsh-git-workbench-root.cursor-col-resize,.dsh-git-workbench-root .cursor-col-resize{cursor:col-resize}.dsh-git-workbench-root.cursor-default,.dsh-git-workbench-root .cursor-default{cursor:default}.dsh-git-workbench-root.cursor-not-allowed,.dsh-git-workbench-root .cursor-not-allowed{cursor:not-allowed}.dsh-git-workbench-root.cursor-pointer,.dsh-git-workbench-root .cursor-pointer{cursor:pointer}.dsh-git-workbench-root.cursor-row-resize,.dsh-git-workbench-root .cursor-row-resize{cursor:row-resize}.dsh-git-workbench-root.resize,.dsh-git-workbench-root .resize{resize:both}.dsh-git-workbench-root.resize-none,.dsh-git-workbench-root .resize-none{resize:none}.dsh-git-workbench-root.grid-cols-1,.dsh-git-workbench-root .grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-2,.dsh-git-workbench-root .grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-3,.dsh-git-workbench-root .grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-4,.dsh-git-workbench-root .grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.dsh-git-workbench-root.flex-col,.dsh-git-workbench-root .flex-col{flex-direction:column}.dsh-git-workbench-root.flex-row,.dsh-git-workbench-root .flex-row{flex-direction:row}.dsh-git-workbench-root.flex-wrap,.dsh-git-workbench-root .flex-wrap{flex-wrap:wrap}.dsh-git-workbench-root.items-center,.dsh-git-workbench-root .items-center{align-items:center}.dsh-git-workbench-root.items-start,.dsh-git-workbench-root .items-start{align-items:flex-start}.dsh-git-workbench-root.justify-between,.dsh-git-workbench-root .justify-between{justify-content:space-between}.dsh-git-workbench-root.justify-center,.dsh-git-workbench-root .justify-center{justify-content:center}.dsh-git-workbench-root.justify-end,.dsh-git-workbench-root .justify-end{justify-content:flex-end}.dsh-git-workbench-root.gap-0\\.5,.dsh-git-workbench-root .gap-0\\.5{gap:calc(var(--spacing) * .5)}.dsh-git-workbench-root.gap-1,.dsh-git-workbench-root .gap-1{gap:var(--spacing)}.dsh-git-workbench-root.gap-1\\.5,.dsh-git-workbench-root .gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.gap-2,.dsh-git-workbench-root .gap-2{gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root.gap-2\\.5,.dsh-git-workbench-root .gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.gap-3,.dsh-git-workbench-root .gap-3{gap:calc(var(--spacing) * 3)}.dsh-git-workbench-root.gap-5,.dsh-git-workbench-root .gap-5{gap:calc(var(--spacing) * 5)}.dsh-git-workbench-root:where(.space-y-0\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-1>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-1>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-1\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-2>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-2>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-2\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-3>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-3>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-3\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-3\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 3.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-4>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-4>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root.gap-x-3,.dsh-git-workbench-root .gap-x-3{column-gap:calc(var(--spacing) * 3)}.dsh-git-workbench-root.gap-y-1,.dsh-git-workbench-root .gap-y-1{row-gap:var(--spacing)}.dsh-git-workbench-root.gap-y-2,.dsh-git-workbench-root .gap-y-2{row-gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root:where(.divide-x>:not(:last-child)),.dsh-git-workbench-root :where(.divide-x>:not(:last-child)){--tw-divide-x-reverse: 0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.dsh-git-workbench-root:where(.divide-y>:not(:last-child)),.dsh-git-workbench-root :where(.divide-y>:not(:last-child)){--tw-divide-y-reverse: 0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}.dsh-git-workbench-root:where(.divide-\\[\\#2B2D30\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#2B2D30\\]>:not(:last-child)){border-color:#2b2d30}.dsh-git-workbench-root:where(.divide-\\[\\#2B2D30\\]\\/40>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#2B2D30\\]\\/40>:not(:last-child)){border-color:color-mix(in oklab,#2B2D30 40%,transparent)}.dsh-git-workbench-root:where(.divide-\\[\\#393B40\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#393B40\\]>:not(:last-child)){border-color:#393b40}.dsh-git-workbench-root:where(.divide-\\[\\#323438\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#323438\\]>:not(:last-child)){border-color:#323438}.dsh-git-workbench-root.truncate,.dsh-git-workbench-root .truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dsh-git-workbench-root.overflow-auto,.dsh-git-workbench-root .overflow-auto{overflow:auto}.dsh-git-workbench-root.overflow-hidden,.dsh-git-workbench-root .overflow-hidden{overflow:hidden}.dsh-git-workbench-root.overflow-x-auto,.dsh-git-workbench-root .overflow-x-auto{overflow-x:auto}.dsh-git-workbench-root.overflow-y-auto,.dsh-git-workbench-root .overflow-y-auto{overflow-y:auto}.dsh-git-workbench-root.rounded,.dsh-git-workbench-root .rounded{border-radius:.25rem}.dsh-git-workbench-root.rounded-\\[2px\\],.dsh-git-workbench-root .rounded-\\[2px\\]{border-radius:2px}.dsh-git-workbench-root.rounded-\\[3px\\],.dsh-git-workbench-root .rounded-\\[3px\\]{border-radius:3px}.dsh-git-workbench-root.rounded-lg,.dsh-git-workbench-root .rounded-lg{border-radius:var(--radius-lg)}.dsh-git-workbench-root.rounded-md,.dsh-git-workbench-root .rounded-md{border-radius:var(--radius-md)}.dsh-git-workbench-root.border,.dsh-git-workbench-root .border{border-style:var(--tw-border-style);border-width:1px}.dsh-git-workbench-root.border-y,.dsh-git-workbench-root .border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.dsh-git-workbench-root.border-t,.dsh-git-workbench-root .border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.dsh-git-workbench-root.border-r,.dsh-git-workbench-root .border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.dsh-git-workbench-root.border-b,.dsh-git-workbench-root .border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.dsh-git-workbench-root.border-b-2,.dsh-git-workbench-root .border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.dsh-git-workbench-root.border-l,.dsh-git-workbench-root .border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.dsh-git-workbench-root.border-\\[\\#2F3136\\],.dsh-git-workbench-root .border-\\[\\#2F3136\\]{border-color:#2f3136}.dsh-git-workbench-root.border-\\[\\#4E5157\\],.dsh-git-workbench-root .border-\\[\\#4E5157\\]{border-color:#4e5157}.dsh-git-workbench-root.border-\\[\\#393B40\\],.dsh-git-workbench-root .border-\\[\\#393B40\\]{border-color:#393b40}.dsh-git-workbench-root.border-\\[\\#393B40\\]\\/80,.dsh-git-workbench-root .border-\\[\\#393B40\\]\\/80{border-color:color-mix(in oklab,#393B40 80%,transparent)}.dsh-git-workbench-root.border-\\[\\#3574F0\\],.dsh-git-workbench-root .border-\\[\\#3574F0\\]{border-color:#3574f0}.dsh-git-workbench-root.border-\\[\\#3574F0\\]\\/40,.dsh-git-workbench-root .border-\\[\\#3574F0\\]\\/40{border-color:color-mix(in oklab,#3574F0 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#3574F0\\]\\/50,.dsh-git-workbench-root .border-\\[\\#3574F0\\]\\/50{border-color:color-mix(in oklab,#3574F0 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#9876AA\\]\\/50,.dsh-git-workbench-root .border-\\[\\#9876AA\\]\\/50{border-color:color-mix(in oklab,#9876AA 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#26282E\\],.dsh-git-workbench-root .border-\\[\\#26282E\\]{border-color:#26282e}.dsh-git-workbench-root.border-\\[\\#43454A\\],.dsh-git-workbench-root .border-\\[\\#43454A\\]{border-color:#43454a}.dsh-git-workbench-root.border-\\[\\#45484F\\],.dsh-git-workbench-root .border-\\[\\#45484F\\]{border-color:#45484f}.dsh-git-workbench-root.border-\\[\\#57965C\\]\\/50,.dsh-git-workbench-root .border-\\[\\#57965C\\]\\/50{border-color:color-mix(in oklab,#57965C 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#323438\\],.dsh-git-workbench-root .border-\\[\\#323438\\]{border-color:#323438}.dsh-git-workbench-root.border-\\[\\#E0A545\\]\\/40,.dsh-git-workbench-root .border-\\[\\#E0A545\\]\\/40{border-color:color-mix(in oklab,#E0A545 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#E0A545\\]\\/50,.dsh-git-workbench-root .border-\\[\\#E0A545\\]\\/50{border-color:color-mix(in oklab,#E0A545 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#F75464\\]\\/40,.dsh-git-workbench-root .border-\\[\\#F75464\\]\\/40{border-color:color-mix(in oklab,#F75464 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#F75464\\]\\/50,.dsh-git-workbench-root .border-\\[\\#F75464\\]\\/50{border-color:color-mix(in oklab,#F75464 50%,transparent)}.dsh-git-workbench-root.border-transparent,.dsh-git-workbench-root .border-transparent{border-color:transparent}.dsh-git-workbench-root.bg-\\[\\#1B1C1F\\],.dsh-git-workbench-root .bg-\\[\\#1B1C1F\\]{background-color:#1b1c1f}.dsh-git-workbench-root.bg-\\[\\#1E1F22\\],.dsh-git-workbench-root .bg-\\[\\#1E1F22\\]{background-color:#1e1f22}.dsh-git-workbench-root.bg-\\[\\#2B2D30\\],.dsh-git-workbench-root .bg-\\[\\#2B2D30\\]{background-color:#2b2d30}.dsh-git-workbench-root.bg-\\[\\#2E436E\\],.dsh-git-workbench-root .bg-\\[\\#2E436E\\]{background-color:#2e436e}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/30,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/30{background-color:color-mix(in oklab,#2E436E 30%,transparent)}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/35{background-color:color-mix(in oklab,#2E436E 35%,transparent)}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/65,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/65{background-color:color-mix(in oklab,#2E436E 65%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3A311D\\],.dsh-git-workbench-root .bg-\\[\\#3A311D\\]{background-color:#3a311d}.dsh-git-workbench-root.bg-\\[\\#3A311D\\]\\/60,.dsh-git-workbench-root .bg-\\[\\#3A311D\\]\\/60{background-color:color-mix(in oklab,#3A311D 60%,transparent)}.dsh-git-workbench-root.bg-\\[\\#191A1D\\],.dsh-git-workbench-root .bg-\\[\\#191A1D\\]{background-color:#191a1d}.dsh-git-workbench-root.bg-\\[\\#393B40\\],.dsh-git-workbench-root .bg-\\[\\#393B40\\]{background-color:#393b40}.dsh-git-workbench-root.bg-\\[\\#548AF7\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#548AF7\\]\\/15{background-color:color-mix(in oklab,#548AF7 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3574F0\\],.dsh-git-workbench-root .bg-\\[\\#3574F0\\]{background-color:#3574f0}.dsh-git-workbench-root.bg-\\[\\#3574F0\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#3574F0\\]\\/15{background-color:color-mix(in oklab,#3574F0 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3574F0\\]\\/25,.dsh-git-workbench-root .bg-\\[\\#3574F0\\]\\/25{background-color:color-mix(in oklab,#3574F0 25%,transparent)}.dsh-git-workbench-root.bg-\\[\\#9876AA\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#9876AA\\]\\/20{background-color:color-mix(in oklab,#9876AA 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#26282E\\],.dsh-git-workbench-root .bg-\\[\\#26282E\\]{background-color:#26282e}.dsh-git-workbench-root.bg-\\[\\#48272B\\],.dsh-git-workbench-root .bg-\\[\\#48272B\\]{background-color:#48272b}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/50,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/50{background-color:color-mix(in oklab,#48272B 50%,transparent)}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/60,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/60{background-color:color-mix(in oklab,#48272B 60%,transparent)}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/70,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/70{background-color:color-mix(in oklab,#48272B 70%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\],.dsh-git-workbench-root .bg-\\[\\#57965C\\]{background-color:#57965c}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/15{background-color:color-mix(in oklab,#57965C 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/20{background-color:color-mix(in oklab,#57965C 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/35{background-color:color-mix(in oklab,#57965C 35%,transparent)}.dsh-git-workbench-root.bg-\\[\\#222429\\],.dsh-git-workbench-root .bg-\\[\\#222429\\]{background-color:#222429}.dsh-git-workbench-root.bg-\\[\\#252629\\],.dsh-git-workbench-root .bg-\\[\\#252629\\]{background-color:#252629}.dsh-git-workbench-root.bg-\\[\\#294436\\]\\/50,.dsh-git-workbench-root .bg-\\[\\#294436\\]\\/50{background-color:color-mix(in oklab,#294436 50%,transparent)}.dsh-git-workbench-root.bg-\\[\\#323438\\],.dsh-git-workbench-root .bg-\\[\\#323438\\]{background-color:#323438}.dsh-git-workbench-root.bg-\\[\\#D97706\\],.dsh-git-workbench-root .bg-\\[\\#D97706\\]{background-color:#d97706}.dsh-git-workbench-root.bg-\\[\\#E0A545\\],.dsh-git-workbench-root .bg-\\[\\#E0A545\\]{background-color:#e0a545}.dsh-git-workbench-root.bg-\\[\\#E0A545\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#E0A545\\]\\/15{background-color:color-mix(in oklab,#E0A545 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\],.dsh-git-workbench-root .bg-\\[\\#F75464\\]{background-color:#f75464}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/15{background-color:color-mix(in oklab,#F75464 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/20{background-color:color-mix(in oklab,#F75464 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/35{background-color:color-mix(in oklab,#F75464 35%,transparent)}.dsh-git-workbench-root.bg-black\\/60,.dsh-git-workbench-root .bg-black\\/60{background-color:color-mix(in srgb,#000 60%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 60%,transparent)}}.dsh-git-workbench-root.bg-black\\/65,.dsh-git-workbench-root .bg-black\\/65{background-color:color-mix(in srgb,#000 65%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 65%,transparent)}}.dsh-git-workbench-root.bg-black\\/70,.dsh-git-workbench-root .bg-black\\/70{background-color:color-mix(in srgb,#000 70%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 70%,transparent)}}.dsh-git-workbench-root.bg-transparent,.dsh-git-workbench-root .bg-transparent{background-color:transparent}.dsh-git-workbench-root.p-0\\.5,.dsh-git-workbench-root .p-0\\.5{padding:calc(var(--spacing) * .5)}.dsh-git-workbench-root.p-1,.dsh-git-workbench-root .p-1{padding:var(--spacing)}.dsh-git-workbench-root.p-2,.dsh-git-workbench-root .p-2{padding:calc(var(--spacing) * 2)}.dsh-git-workbench-root.p-2\\.5,.dsh-git-workbench-root .p-2\\.5{padding:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.p-3,.dsh-git-workbench-root .p-3{padding:calc(var(--spacing) * 3)}.dsh-git-workbench-root.p-4,.dsh-git-workbench-root .p-4{padding:calc(var(--spacing) * 4)}.dsh-git-workbench-root.p-5,.dsh-git-workbench-root .p-5{padding:calc(var(--spacing) * 5)}.dsh-git-workbench-root.p-6,.dsh-git-workbench-root .p-6{padding:calc(var(--spacing) * 6)}.dsh-git-workbench-root.px-0\\.5,.dsh-git-workbench-root .px-0\\.5{padding-inline:calc(var(--spacing) * .5)}.dsh-git-workbench-root.px-1,.dsh-git-workbench-root .px-1{padding-inline:var(--spacing)}.dsh-git-workbench-root.px-1\\.5,.dsh-git-workbench-root .px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.px-2,.dsh-git-workbench-root .px-2{padding-inline:calc(var(--spacing) * 2)}.dsh-git-workbench-root.px-2\\.5,.dsh-git-workbench-root .px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.px-3,.dsh-git-workbench-root .px-3{padding-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.px-3\\.5,.dsh-git-workbench-root .px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.px-4,.dsh-git-workbench-root .px-4{padding-inline:calc(var(--spacing) * 4)}.dsh-git-workbench-root.py-0\\.5,.dsh-git-workbench-root .py-0\\.5{padding-block:calc(var(--spacing) * .5)}.dsh-git-workbench-root.py-1,.dsh-git-workbench-root .py-1{padding-block:var(--spacing)}.dsh-git-workbench-root.py-1\\.5,.dsh-git-workbench-root .py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.py-2,.dsh-git-workbench-root .py-2{padding-block:calc(var(--spacing) * 2)}.dsh-git-workbench-root.py-2\\.5,.dsh-git-workbench-root .py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.py-3,.dsh-git-workbench-root .py-3{padding-block:calc(var(--spacing) * 3)}.dsh-git-workbench-root.py-4,.dsh-git-workbench-root .py-4{padding-block:calc(var(--spacing) * 4)}.dsh-git-workbench-root.py-12,.dsh-git-workbench-root .py-12{padding-block:calc(var(--spacing) * 12)}.dsh-git-workbench-root.pt-0\\.5,.dsh-git-workbench-root .pt-0\\.5{padding-top:calc(var(--spacing) * .5)}.dsh-git-workbench-root.pt-1,.dsh-git-workbench-root .pt-1{padding-top:var(--spacing)}.dsh-git-workbench-root.pt-2,.dsh-git-workbench-root .pt-2{padding-top:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pr-1,.dsh-git-workbench-root .pr-1{padding-right:var(--spacing)}.dsh-git-workbench-root.pr-2,.dsh-git-workbench-root .pr-2{padding-right:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pr-2\\.5,.dsh-git-workbench-root .pr-2\\.5{padding-right:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.pr-3,.dsh-git-workbench-root .pr-3{padding-right:calc(var(--spacing) * 3)}.dsh-git-workbench-root.pr-6,.dsh-git-workbench-root .pr-6{padding-right:calc(var(--spacing) * 6)}.dsh-git-workbench-root.pl-2,.dsh-git-workbench-root .pl-2{padding-left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pl-3,.dsh-git-workbench-root .pl-3{padding-left:calc(var(--spacing) * 3)}.dsh-git-workbench-root.pl-3\\.5,.dsh-git-workbench-root .pl-3\\.5{padding-left:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.pl-4,.dsh-git-workbench-root .pl-4{padding-left:calc(var(--spacing) * 4)}.dsh-git-workbench-root.pl-5,.dsh-git-workbench-root .pl-5{padding-left:calc(var(--spacing) * 5)}.dsh-git-workbench-root.pl-6,.dsh-git-workbench-root .pl-6{padding-left:calc(var(--spacing) * 6)}.dsh-git-workbench-root.pl-8,.dsh-git-workbench-root .pl-8{padding-left:calc(var(--spacing) * 8)}.dsh-git-workbench-root.pl-24,.dsh-git-workbench-root .pl-24{padding-left:calc(var(--spacing) * 24)}.dsh-git-workbench-root.text-center,.dsh-git-workbench-root .text-center{text-align:center}.dsh-git-workbench-root.text-left,.dsh-git-workbench-root .text-left{text-align:left}.dsh-git-workbench-root.text-right,.dsh-git-workbench-root .text-right{text-align:right}.dsh-git-workbench-root.font-mono,.dsh-git-workbench-root .font-mono{font-family:var(--font-mono)}.dsh-git-workbench-root.font-sans,.dsh-git-workbench-root .font-sans{font-family:var(--font-sans)}.dsh-git-workbench-root.text-base,.dsh-git-workbench-root .text-base{font-size:var(--text-base);line-height:var(--tw-leading, var(--text-base--line-height))}.dsh-git-workbench-root.text-sm,.dsh-git-workbench-root .text-sm{font-size:var(--text-sm);line-height:var(--tw-leading, var(--text-sm--line-height))}.dsh-git-workbench-root.text-xs,.dsh-git-workbench-root .text-xs{font-size:var(--text-xs);line-height:var(--tw-leading, var(--text-xs--line-height))}.dsh-git-workbench-root.text-\\[10px\\],.dsh-git-workbench-root .text-\\[10px\\]{font-size:10px}.dsh-git-workbench-root.text-\\[11px\\],.dsh-git-workbench-root .text-\\[11px\\]{font-size:11px}.dsh-git-workbench-root.text-\\[12px\\],.dsh-git-workbench-root .text-\\[12px\\]{font-size:12px}.dsh-git-workbench-root.leading-5,.dsh-git-workbench-root .leading-5{--tw-leading: calc(var(--spacing) * 5);line-height:calc(var(--spacing) * 5)}.dsh-git-workbench-root.leading-none,.dsh-git-workbench-root .leading-none{--tw-leading: 1;line-height:1}.dsh-git-workbench-root.leading-relaxed,.dsh-git-workbench-root .leading-relaxed{--tw-leading: var(--leading-relaxed);line-height:var(--leading-relaxed)}.dsh-git-workbench-root.leading-snug,.dsh-git-workbench-root .leading-snug{--tw-leading: var(--leading-snug);line-height:var(--leading-snug)}.dsh-git-workbench-root.leading-tight,.dsh-git-workbench-root .leading-tight{--tw-leading: var(--leading-tight);line-height:var(--leading-tight)}.dsh-git-workbench-root.font-medium,.dsh-git-workbench-root .font-medium{--tw-font-weight: var(--font-weight-medium);font-weight:var(--font-weight-medium)}.dsh-git-workbench-root.font-semibold,.dsh-git-workbench-root .font-semibold{--tw-font-weight: var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.dsh-git-workbench-root.tracking-tight,.dsh-git-workbench-root .tracking-tight{--tw-tracking: var(--tracking-tight);letter-spacing:var(--tracking-tight)}.dsh-git-workbench-root.break-words,.dsh-git-workbench-root .break-words{overflow-wrap:break-word}.dsh-git-workbench-root.break-all,.dsh-git-workbench-root .break-all{word-break:break-all}.dsh-git-workbench-root.whitespace-nowrap,.dsh-git-workbench-root .whitespace-nowrap{white-space:nowrap}.dsh-git-workbench-root.whitespace-pre,.dsh-git-workbench-root .whitespace-pre{white-space:pre}.dsh-git-workbench-root.whitespace-pre-wrap,.dsh-git-workbench-root .whitespace-pre-wrap{white-space:pre-wrap}.dsh-git-workbench-root.text-\\[\\#1E1F22\\],.dsh-git-workbench-root .text-\\[\\#1E1F22\\]{color:#1e1f22}.dsh-git-workbench-root.text-\\[\\#4E5157\\],.dsh-git-workbench-root .text-\\[\\#4E5157\\]{color:#4e5157}.dsh-git-workbench-root.text-\\[\\#6F737A\\],.dsh-git-workbench-root .text-\\[\\#6F737A\\]{color:#6f737a}.dsh-git-workbench-root.text-\\[\\#9DA0A8\\],.dsh-git-workbench-root .text-\\[\\#9DA0A8\\]{color:#9da0a8}.dsh-git-workbench-root.text-\\[\\#9DC0FA\\],.dsh-git-workbench-root .text-\\[\\#9DC0FA\\]{color:#9dc0fa}.dsh-git-workbench-root.text-\\[\\#83ABFF\\],.dsh-git-workbench-root .text-\\[\\#83ABFF\\]{color:#83abff}.dsh-git-workbench-root.text-\\[\\#86C78B\\],.dsh-git-workbench-root .text-\\[\\#86C78B\\]{color:#86c78b}.dsh-git-workbench-root.text-\\[\\#548AF7\\],.dsh-git-workbench-root .text-\\[\\#548AF7\\]{color:#548af7}.dsh-git-workbench-root.text-\\[\\#868A91\\],.dsh-git-workbench-root .text-\\[\\#868A91\\]{color:#868a91}.dsh-git-workbench-root.text-\\[\\#3574F0\\],.dsh-git-workbench-root .text-\\[\\#3574F0\\]{color:#3574f0}.dsh-git-workbench-root.text-\\[\\#9876AA\\],.dsh-git-workbench-root .text-\\[\\#9876AA\\]{color:#9876aa}.dsh-git-workbench-root.text-\\[\\#57965C\\],.dsh-git-workbench-root .text-\\[\\#57965C\\]{color:#57965c}.dsh-git-workbench-root.text-\\[\\#ADB0B7\\],.dsh-git-workbench-root .text-\\[\\#ADB0B7\\]{color:#adb0b7}.dsh-git-workbench-root.text-\\[\\#B388FF\\],.dsh-git-workbench-root .text-\\[\\#B388FF\\]{color:#b388ff}.dsh-git-workbench-root.text-\\[\\#C4A56B\\],.dsh-git-workbench-root .text-\\[\\#C4A56B\\]{color:#c4a56b}.dsh-git-workbench-root.text-\\[\\#C6A8D6\\],.dsh-git-workbench-root .text-\\[\\#C6A8D6\\]{color:#c6a8d6}.dsh-git-workbench-root.text-\\[\\#C8CCD4\\],.dsh-git-workbench-root .text-\\[\\#C8CCD4\\]{color:#c8ccd4}.dsh-git-workbench-root.text-\\[\\#D16969\\],.dsh-git-workbench-root .text-\\[\\#D16969\\]{color:#d16969}.dsh-git-workbench-root.text-\\[\\#DFE1E5\\],.dsh-git-workbench-root .text-\\[\\#DFE1E5\\]{color:#dfe1e5}.dsh-git-workbench-root.text-\\[\\#E0A545\\],.dsh-git-workbench-root .text-\\[\\#E0A545\\]{color:#e0a545}.dsh-git-workbench-root.text-\\[\\#E2B761\\],.dsh-git-workbench-root .text-\\[\\#E2B761\\]{color:#e2b761}.dsh-git-workbench-root.text-\\[\\#F75464\\],.dsh-git-workbench-root .text-\\[\\#F75464\\]{color:#f75464}.dsh-git-workbench-root.text-\\[\\#FF8A95\\],.dsh-git-workbench-root .text-\\[\\#FF8A95\\]{color:#ff8a95}.dsh-git-workbench-root.text-white,.dsh-git-workbench-root .text-white{color:var(--color-white)}.dsh-git-workbench-root.tabular-nums,.dsh-git-workbench-root .tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.dsh-git-workbench-root.line-through,.dsh-git-workbench-root .line-through{text-decoration-line:line-through}.dsh-git-workbench-root.accent-\\[\\#3574F0\\],.dsh-git-workbench-root .accent-\\[\\#3574F0\\]{accent-color:#3574F0}.dsh-git-workbench-root.opacity-0,.dsh-git-workbench-root .opacity-0{opacity:0%}.dsh-git-workbench-root.opacity-40,.dsh-git-workbench-root .opacity-40{opacity:40%}.dsh-git-workbench-root.opacity-45,.dsh-git-workbench-root .opacity-45{opacity:45%}.dsh-git-workbench-root.opacity-50,.dsh-git-workbench-root .opacity-50{opacity:50%}.dsh-git-workbench-root.opacity-100,.dsh-git-workbench-root .opacity-100{opacity:100%}.dsh-git-workbench-root.shadow-2xl,.dsh-git-workbench-root .shadow-2xl{--tw-shadow: 0 25px 50px -12px var(--tw-shadow-color, rgb(0 0 0 / .25));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.dsh-git-workbench-root.shadow-xl,.dsh-git-workbench-root .shadow-xl{--tw-shadow: 0 20px 25px -5px var(--tw-shadow-color, rgb(0 0 0 / .1)), 0 8px 10px -6px var(--tw-shadow-color, rgb(0 0 0 / .1));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.dsh-git-workbench-root.blur,.dsh-git-workbench-root .blur{--tw-blur: blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.dsh-git-workbench-root.filter,.dsh-git-workbench-root .filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.dsh-git-workbench-root.transition-all,.dsh-git-workbench-root .transition-all{transition-property:all;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.transition-colors,.dsh-git-workbench-root .transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.transition-opacity,.dsh-git-workbench-root .transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.duration-200,.dsh-git-workbench-root .duration-200{--tw-duration: .2s;transition-duration:.2s}.dsh-git-workbench-root.select-none,.dsh-git-workbench-root .select-none{-webkit-user-select:none;user-select:none}@media(hover:hover){.dsh-git-workbench-root:is(:where(.group):hover .group-hover\\:text-white),.dsh-git-workbench-root :is(:where(.group):hover .group-hover\\:text-white){color:var(--color-white)}.dsh-git-workbench-root:is(:where(.group):hover .group-hover\\:opacity-100),.dsh-git-workbench-root :is(:where(.group):hover .group-hover\\:opacity-100){opacity:100%}.dsh-git-workbench-root:is(:where(.group\\/hunk):hover .group-hover\\/hunk\\:opacity-100),.dsh-git-workbench-root :is(:where(.group\\/hunk):hover .group-hover\\/hunk\\:opacity-100){opacity:100%}}.dsh-git-workbench-root.placeholder\\:text-\\[\\#6F737A\\]::placeholder,.dsh-git-workbench-root .placeholder\\:text-\\[\\#6F737A\\]::placeholder{color:#6f737a}@media(hover:hover){.dsh-git-workbench-root.hover\\:border-\\[\\#4E5157\\]:hover,.dsh-git-workbench-root .hover\\:border-\\[\\#4E5157\\]:hover{border-color:#4e5157}.dsh-git-workbench-root.hover\\:bg-\\[\\#2B2D30\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2B2D30\\]:hover{background-color:#2b2d30}.dsh-git-workbench-root.hover\\:bg-\\[\\#2E436E\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2E436E\\]:hover{background-color:#2e436e}.dsh-git-workbench-root.hover\\:bg-\\[\\#2E436E\\]\\/50:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2E436E\\]\\/50:hover{background-color:color-mix(in oklab,#2E436E 50%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#2F3136\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2F3136\\]:hover{background-color:#2f3136}.dsh-git-workbench-root.hover\\:bg-\\[\\#66ad6c\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#66ad6c\\]:hover{background-color:#66ad6c}.dsh-git-workbench-root.hover\\:bg-\\[\\#383B40\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#383B40\\]:hover{background-color:#383b40}.dsh-git-workbench-root.hover\\:bg-\\[\\#393B40\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#393B40\\]:hover{background-color:#393b40}.dsh-git-workbench-root.hover\\:bg-\\[\\#548AF7\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#548AF7\\]\\/30:hover{background-color:color-mix(in oklab,#548AF7 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#3574F0\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#3574F0\\]:hover{background-color:#3574f0}.dsh-git-workbench-root.hover\\:bg-\\[\\#3574F0\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#3574F0\\]\\/25:hover{background-color:color-mix(in oklab,#3574F0 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#4682FA\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#4682FA\\]:hover{background-color:#4682fa}.dsh-git-workbench-root.hover\\:bg-\\[\\#26282E\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#26282E\\]:hover{background-color:#26282e}.dsh-git-workbench-root.hover\\:bg-\\[\\#57965C\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#57965C\\]\\/30:hover{background-color:color-mix(in oklab,#57965C 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#323438\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#323438\\]:hover{background-color:#323438}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]:hover{background-color:#e0a545}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]\\/25:hover{background-color:color-mix(in oklab,#E0A545 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]\\/30:hover{background-color:color-mix(in oklab,#E0A545 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#F75464\\]\\/20:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#F75464\\]\\/20:hover{background-color:color-mix(in oklab,#F75464 20%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#F75464\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#F75464\\]\\/25:hover{background-color:color-mix(in oklab,#F75464 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#ff6978\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#ff6978\\]:hover{background-color:#ff6978}.dsh-git-workbench-root.hover\\:text-\\[\\#548AF7\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#548AF7\\]:hover{color:#548af7}.dsh-git-workbench-root.hover\\:text-\\[\\#DFE1E5\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#DFE1E5\\]:hover{color:#dfe1e5}.dsh-git-workbench-root.hover\\:text-\\[\\#E0A545\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#E0A545\\]:hover{color:#e0a545}.dsh-git-workbench-root.hover\\:text-\\[\\#F75464\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#F75464\\]:hover{color:#f75464}.dsh-git-workbench-root.hover\\:text-white:hover,.dsh-git-workbench-root .hover\\:text-white:hover{color:var(--color-white)}.dsh-git-workbench-root.hover\\:underline:hover,.dsh-git-workbench-root .hover\\:underline:hover{text-decoration-line:underline}}.dsh-git-workbench-root.focus\\:border-\\[\\#3574F0\\]:focus,.dsh-git-workbench-root .focus\\:border-\\[\\#3574F0\\]:focus{border-color:#3574f0}.dsh-git-workbench-root.focus\\:outline-none:focus,.dsh-git-workbench-root .focus\\:outline-none:focus{--tw-outline-style: none;outline-style:none}.dsh-git-workbench-root.disabled\\:cursor-not-allowed:disabled,.dsh-git-workbench-root .disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.dsh-git-workbench-root.disabled\\:opacity-30:disabled,.dsh-git-workbench-root .disabled\\:opacity-30:disabled{opacity:30%}.dsh-git-workbench-root.disabled\\:opacity-40:disabled,.dsh-git-workbench-root .disabled\\:opacity-40:disabled{opacity:40%}.dsh-git-workbench-root.disabled\\:opacity-45:disabled,.dsh-git-workbench-root .disabled\\:opacity-45:disabled{opacity:45%}.dsh-git-workbench-root.disabled\\:opacity-50:disabled,.dsh-git-workbench-root .disabled\\:opacity-50:disabled{opacity:50%}.dsh-git-workbench-root.disabled\\:opacity-60:disabled,.dsh-git-workbench-root .disabled\\:opacity-60:disabled{opacity:60%}@media(width>=40rem){.dsh-git-workbench-root.sm\\:inline,.dsh-git-workbench-root .sm\\:inline{display:inline}.dsh-git-workbench-root.sm\\:inline-flex,.dsh-git-workbench-root .sm\\:inline-flex{display:inline-flex}.dsh-git-workbench-root.sm\\:w-40,.dsh-git-workbench-root .sm\\:w-40{width:calc(var(--spacing) * 40)}.dsh-git-workbench-root.sm\\:w-48,.dsh-git-workbench-root .sm\\:w-48{width:calc(var(--spacing) * 48)}.dsh-git-workbench-root.sm\\:w-\\[310px\\],.dsh-git-workbench-root .sm\\:w-\\[310px\\]{width:310px}.dsh-git-workbench-root.sm\\:w-\\[320px\\],.dsh-git-workbench-root .sm\\:w-\\[320px\\]{width:320px}.dsh-git-workbench-root.sm\\:w-\\[380px\\],.dsh-git-workbench-root .sm\\:w-\\[380px\\]{width:380px}.dsh-git-workbench-root.sm\\:max-w-\\[200px\\],.dsh-git-workbench-root .sm\\:max-w-\\[200px\\]{max-width:200px}.dsh-git-workbench-root.sm\\:max-w-\\[220px\\],.dsh-git-workbench-root .sm\\:max-w-\\[220px\\]{max-width:220px}.dsh-git-workbench-root.sm\\:grid-cols-2,.dsh-git-workbench-root .sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.dsh-git-workbench-root.sm\\:flex-row,.dsh-git-workbench-root .sm\\:flex-row{flex-direction:row}.dsh-git-workbench-root.sm\\:gap-2,.dsh-git-workbench-root .sm\\:gap-2{gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root.sm\\:gap-4,.dsh-git-workbench-root .sm\\:gap-4{gap:calc(var(--spacing) * 4)}.dsh-git-workbench-root.sm\\:p-4,.dsh-git-workbench-root .sm\\:p-4{padding:calc(var(--spacing) * 4)}.dsh-git-workbench-root.sm\\:p-5,.dsh-git-workbench-root .sm\\:p-5{padding:calc(var(--spacing) * 5)}.dsh-git-workbench-root.sm\\:px-3,.dsh-git-workbench-root .sm\\:px-3{padding-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.sm\\:px-5,.dsh-git-workbench-root .sm\\:px-5{padding-inline:calc(var(--spacing) * 5)}.dsh-git-workbench-root.sm\\:px-6,.dsh-git-workbench-root .sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}}@media(width>=48rem){.dsh-git-workbench-root.md\\:block,.dsh-git-workbench-root .md\\:block{display:block}.dsh-git-workbench-root.md\\:inline,.dsh-git-workbench-root .md\\:inline{display:inline}.dsh-git-workbench-root.md\\:max-h-none,.dsh-git-workbench-root .md\\:max-h-none{max-height:none}.dsh-git-workbench-root.md\\:w-80,.dsh-git-workbench-root .md\\:w-80{width:calc(var(--spacing) * 80)}.dsh-git-workbench-root.md\\:flex-row,.dsh-git-workbench-root .md\\:flex-row{flex-direction:row}.dsh-git-workbench-root:where(.md\\:divide-x>:not(:last-child)),.dsh-git-workbench-root :where(.md\\:divide-x>:not(:last-child)){--tw-divide-x-reverse: 0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.dsh-git-workbench-root:where(.md\\:divide-y-0>:not(:last-child)),.dsh-git-workbench-root :where(.md\\:divide-y-0>:not(:last-child)){--tw-divide-y-reverse: 0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(0px * var(--tw-divide-y-reverse));border-bottom-width:calc(0px * calc(1 - var(--tw-divide-y-reverse)))}}@media(width>=64rem){.dsh-git-workbench-root.lg\\:inline,.dsh-git-workbench-root .lg\\:inline{display:inline}.dsh-git-workbench-root.lg\\:w-60,.dsh-git-workbench-root .lg\\:w-60{width:calc(var(--spacing) * 60)}.dsh-git-workbench-root.lg\\:w-80,.dsh-git-workbench-root .lg\\:w-80{width:calc(var(--spacing) * 80)}.dsh-git-workbench-root.lg\\:w-96,.dsh-git-workbench-root .lg\\:w-96{width:calc(var(--spacing) * 96)}}.dsh-git-workbench-root{box-sizing:border-box;font-family:var(--font-sans);font-size:14px;background-color:#1e1f22;color:#dfe1e5;line-height:1.45;pointer-events:auto;-webkit-app-region:no-drag}.dsh-git-workbench-root :where(*,*:before,*:after){box-sizing:border-box;border-width:0;border-style:solid;border-color:#393b40}.dsh-git-workbench-root :where(h1,h2,h3,h4,h5,h6,p,ul,ol,pre,figure,blockquote,dl,dd){margin:0;padding:0}.dsh-git-workbench-root :where(h1,h2,h3,h4,h5,h6){font-size:inherit;font-weight:inherit}.dsh-git-workbench-root :where(ul,ol,menu){list-style:none}.dsh-git-workbench-root :where(svg,img,video,canvas){display:block;vertical-align:middle}.dsh-git-workbench-root :where(button,input,select,optgroup,textarea){font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;border-radius:0;background-color:transparent;-webkit-app-region:no-drag}.dsh-git-workbench-root :where(button,[type=button],[type=reset],[type=submit]){appearance:none;-webkit-appearance:none;background-image:none}.dsh-git-workbench-root :where(input[type=checkbox]){appearance:auto;-webkit-appearance:checkbox;width:14px;height:14px;min-width:14px;min-height:14px;flex-shrink:0;cursor:pointer;accent-color:#3574f0}.dsh-git-workbench-root ::-webkit-scrollbar{width:8px;height:8px}.dsh-git-workbench-root ::-webkit-scrollbar-track{background:transparent}.dsh-git-workbench-root ::-webkit-scrollbar-thumb{background:#3d4047;border-radius:4px}.dsh-git-workbench-root ::-webkit-scrollbar-thumb:hover{background:#4f535c}.dsh-git-workbench-root .tabular-nums{font-variant-numeric:tabular-nums}@property --tw-translate-x{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-translate-y{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-translate-z{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-space-y-reverse{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-divide-x-reverse{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-border-style{syntax: "*"; inherits: false; initial-value: solid;}@property --tw-divide-y-reverse{syntax: "*"; inherits: false; initial-value: 0;}@property --tw-leading{syntax: "*"; inherits: false;}@property --tw-font-weight{syntax: "*"; inherits: false;}@property --tw-tracking{syntax: "*"; inherits: false;}@property --tw-ordinal{syntax: "*"; inherits: false;}@property --tw-slashed-zero{syntax: "*"; inherits: false;}@property --tw-numeric-figure{syntax: "*"; inherits: false;}@property --tw-numeric-spacing{syntax: "*"; inherits: false;}@property --tw-numeric-fraction{syntax: "*"; inherits: false;}@property --tw-shadow{syntax: "*"; inherits: false; initial-value: 0 0 #0000;}@property --tw-shadow-color{syntax: "*"; inherits: false;}@property --tw-shadow-alpha{syntax: "<percentage>"; inherits: false; initial-value: 100%;}@property --tw-inset-shadow{syntax: "*"; inherits: false; initial-value: 0 0 #0000;}@property --tw-inset-shadow-color{syntax: "*"; inherits: false;}@property --tw-inset-shadow-alpha{syntax: "<percentage>"; inherits: false; initial-value: 100%;}@property --tw-ring-color{syntax: "*"; inherits: false;}@property --tw-ring-shadow{syntax: "*"; inherits: false; initial-value: 0 0 #0000;}@property --tw-inset-ring-color{syntax: "*"; inherits: false;}@property --tw-inset-ring-shadow{syntax: "*"; inherits: false; initial-value: 0 0 #0000;}@property --tw-ring-inset{syntax: "*"; inherits: false;}@property --tw-ring-offset-width{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --tw-ring-offset-color{syntax: "*"; inherits: false; initial-value: #fff;}@property --tw-ring-offset-shadow{syntax: "*"; inherits: false; initial-value: 0 0 #0000;}@property --tw-blur{syntax: "*"; inherits: false;}@property --tw-brightness{syntax: "*"; inherits: false;}@property --tw-contrast{syntax: "*"; inherits: false;}@property --tw-grayscale{syntax: "*"; inherits: false;}@property --tw-hue-rotate{syntax: "*"; inherits: false;}@property --tw-invert{syntax: "*"; inherits: false;}@property --tw-opacity{syntax: "*"; inherits: false;}@property --tw-saturate{syntax: "*"; inherits: false;}@property --tw-sepia{syntax: "*"; inherits: false;}@property --tw-drop-shadow{syntax: "*"; inherits: false;}@property --tw-drop-shadow-color{syntax: "*"; inherits: false;}@property --tw-drop-shadow-alpha{syntax: "<percentage>"; inherits: false; initial-value: 100%;}@property --tw-drop-shadow-size{syntax: "*"; inherits: false;}@property --tw-duration{syntax: "*"; inherits: false;}@keyframes spin{to{transform:rotate(360deg)}}@supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))){.dsh-git-workbench-root *,.dsh-git-workbench-root,.dsh-git-workbench-root :before,.dsh-git-workbench-root:before,.dsh-git-workbench-root :after,.dsh-git-workbench-root:after,.dsh-git-workbench-root ::backdrop{--tw-translate-x: 0;--tw-translate-y: 0;--tw-translate-z: 0;--tw-space-y-reverse: 0;--tw-divide-x-reverse: 0;--tw-border-style: solid;--tw-divide-y-reverse: 0;--tw-leading: initial;--tw-font-weight: initial;--tw-tracking: initial;--tw-ordinal: initial;--tw-slashed-zero: initial;--tw-numeric-figure: initial;--tw-numeric-spacing: initial;--tw-numeric-fraction: initial;--tw-shadow: 0 0 #0000;--tw-shadow-color: initial;--tw-shadow-alpha: 100%;--tw-inset-shadow: 0 0 #0000;--tw-inset-shadow-color: initial;--tw-inset-shadow-alpha: 100%;--tw-ring-color: initial;--tw-ring-shadow: 0 0 #0000;--tw-inset-ring-color: initial;--tw-inset-ring-shadow: 0 0 #0000;--tw-ring-inset: initial;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-offset-shadow: 0 0 #0000;--tw-blur: initial;--tw-brightness: initial;--tw-contrast: initial;--tw-grayscale: initial;--tw-hue-rotate: initial;--tw-invert: initial;--tw-opacity: initial;--tw-saturate: initial;--tw-sepia: initial;--tw-drop-shadow: initial;--tw-drop-shadow-color: initial;--tw-drop-shadow-alpha: 100%;--tw-drop-shadow-size: initial;--tw-duration: initial}}\n';

// src/dsh/client.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var GIT_WORKBENCH_ID = "dsh-git-workbench";
var GIT_WORKBENCH_KIND = "dsh-git-workbench";
var NS = "dshGitWorkbench";
var API_BASE = "/api/dsh-git-workbench";
var RUNTIME_STYLE_ID = "dsh-git-workbench-runtime-styles";
function ensureWorkbenchStylesMounted() {
  if (typeof document === "undefined" || typeof client_default !== "string" || !client_default) {
    return () => {
    };
  }
  try {
    const existing = document.getElementById(RUNTIME_STYLE_ID);
    if (existing) {
      if (existing.textContent !== client_default) {
        existing.textContent = client_default;
      }
      return () => {
      };
    }
    const styleEl = document.createElement("style");
    styleEl.id = RUNTIME_STYLE_ID;
    styleEl.setAttribute("data-dsh-git-workbench", "true");
    styleEl.textContent = client_default;
    const mountTarget = document.head || document.documentElement;
    if (mountTarget) {
      mountTarget.appendChild(styleEl);
    }
    return () => {
      try {
        styleEl.remove();
      } catch {
      }
    };
  } catch {
    return () => {
    };
  }
}
var activeSidebarRightService = null;
var zh = {
  title: "Git \u5DE5\u4F5C\u53F0",
  guideTitle: "\u5F53\u524D\u4F1A\u8BDD Git \u5DE5\u4F5C\u53F0",
  guideDescription: "\u81EA\u52A8\u8DDF\u968F\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u533A\uFF0C\u63D0\u4F9B\u5206\u652F\u62D3\u6251\u56FE\u3001Changelists\u3001Hunk \u7EA7 Diff \u4E0E\u4EA4\u4E92\u5F0F\u53D8\u57FA",
  locateInGitWorkbench: "\u5728 Git \u5DE5\u4F5C\u53F0\u4E2D\u67E5\u770B\u53D8\u66F4"
};
var en = {
  title: "Git Workbench",
  guideTitle: "Session Git Workbench",
  guideDescription: "Automatically tracks the active session workspace with commit graph, changelists, hunk diff, and interactive rebase",
  locateInGitWorkbench: "Show in Git Workbench"
};
function noopUseTabInfo() {
  return void 0;
}
function createNoopSelector() {
  return (_selector) => void 0;
}
var noopProjection = () => void 0;
var noopSessionSelector = createNoopSelector();
var noopSessionsSelector = createNoopSelector();
var noopWorkspacesSelector = createNoopSelector();
var noopEnvironmentsSelector = createNoopSelector();
function workspaceEnvironments(ctx) {
  let rows = [];
  const listeners = /* @__PURE__ */ new Set();
  function publish(next) {
    rows = next;
    for (const listener of listeners) listener();
  }
  ctx.inject?.(["workspaces"], (scope) => {
    const source = scope.workspaces?.environments;
    if (!source) return;
    scope.effect(() => {
      const sync = () => publish(source.getSnapshot());
      sync();
      const dispose = source.subscribe(sync);
      return () => {
        dispose();
        publish([]);
      };
    }, "dsh-git-workbench: workspace environments");
  });
  return {
    getSnapshot: () => rows,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}
function GitWorkbenchIcon({ className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      width: "16",
      height: "16",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "6", cy: "6", r: "2.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "6", cy: "18", r: "2.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("circle", { cx: "18", cy: "9", r: "2.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M6 8.5v7" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: "M18 11.5c0 4.5-6 4.5-12 4.5" })
      ]
    }
  );
}
function asNonEmptyString(value) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed;
  }
  return "";
}
function resolveTabTitle(rawTitle) {
  if (typeof rawTitle === "function") {
    try {
      return asNonEmptyString(rawTitle()) || "Git \u5DE5\u4F5C\u53F0";
    } catch {
      return "Git \u5DE5\u4F5C\u53F0";
    }
  }
  return asNonEmptyString(rawTitle) || "Git \u5DE5\u4F5C\u53F0";
}
function extractWorkspaceList(state) {
  if (!state || typeof state !== "object") return [];
  if (Array.isArray(state.items)) return state.items;
  if (Array.isArray(state.workspaces)) return state.workspaces;
  if (state.byId && typeof state.byId === "object") {
    return Object.values(state.byId).filter(
      (item) => Boolean(item && typeof item === "object")
    );
  }
  return [];
}
function GitWorkbenchTabTitle({ useTabInfo }) {
  const useTabInfoHook = typeof useTabInfo === "function" ? useTabInfo : noopUseTabInfo;
  let info;
  try {
    info = useTabInfoHook();
  } catch {
    info = void 0;
  }
  const titleText = resolveTabTitle(info?.tab?.title);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { style: { display: "inline-flex", alignItems: "center", gap: "6px" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(GitWorkbenchIcon, {}),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: titleText })
  ] });
}
function GitWorkbenchTabBody(props) {
  const useTabInfoHook = typeof props.useTabInfo === "function" ? props.useTabInfo : noopUseTabInfo;
  const useSessionHook = typeof props.useSession === "function" ? props.useSession : noopSessionSelector;
  const useProjectionHook = typeof props.useProjection === "function" ? props.useProjection : noopProjection;
  const useSessionsHook = typeof props.useSessions === "function" ? props.useSessions : noopSessionsSelector;
  const useWorkspacesHook = typeof props.useWorkspaces === "function" ? props.useWorkspaces : noopWorkspacesSelector;
  const useEnvironmentsHook = typeof props.useGitWorkbenchEnvironments === "function" ? props.useGitWorkbenchEnvironments : noopEnvironmentsSelector;
  let info;
  try {
    info = useTabInfoHook();
  } catch {
    info = void 0;
  }
  const tabActions = info?.tab?.actions;
  const paneId = info?.panel?.isFloating ? void 0 : info?.panel?.id;
  const tabVisible = info?.tab?.visible !== false;
  const propSessionId = asNonEmptyString(props.sessionId) || asNonEmptyString(info?.tab?.sessionId) || asNonEmptyString(info?.sidebar?.sessionId) || asNonEmptyString(info?.pane?.sessionId) || asNonEmptyString(info?.panel?.sessionId);
  let rawCurrentCatalogSessionId = "";
  try {
    rawCurrentCatalogSessionId = useSessionsHook((state) => {
      try {
        return asNonEmptyString(state?.current);
      } catch {
        return "";
      }
    });
  } catch {
    rawCurrentCatalogSessionId = "";
  }
  const currentCatalogSessionId = asNonEmptyString(rawCurrentCatalogSessionId);
  const effectiveSessionId = propSessionId || currentCatalogSessionId || "";
  let rawProjectedCwd = "";
  try {
    rawProjectedCwd = useProjectionHook("workingDirectory");
  } catch {
    rawProjectedCwd = "";
  }
  const projectedCwd = asNonEmptyString(rawProjectedCwd);
  let sessionRemote = false;
  try {
    const host = useProjectionHook("workingDirectoryHost");
    sessionRemote = Boolean(host && typeof host === "object" && "id" in host && asNonEmptyString(host.id));
  } catch {
  }
  let rawDirFromSession = "";
  try {
    rawDirFromSession = useSessionHook((snap) => {
      try {
        return asNonEmptyString(snap?.projections?.workingDirectory) || asNonEmptyString(snap?.projections?.cwd) || asNonEmptyString(snap?.workingDirectory) || asNonEmptyString(snap?.header?.cwd) || asNonEmptyString(snap?.cwd);
      } catch {
        return "";
      }
    });
  } catch {
    rawDirFromSession = "";
  }
  const dirFromSession = asNonEmptyString(rawDirFromSession);
  let rawTitleFromSession = "";
  try {
    rawTitleFromSession = useSessionHook((snap) => {
      try {
        return asNonEmptyString(snap?.title) || asNonEmptyString(snap?.header?.title);
      } catch {
        return "";
      }
    });
  } catch {
    rawTitleFromSession = "";
  }
  const titleFromSession = asNonEmptyString(rawTitleFromSession);
  let rawDirFromCatalog = "";
  try {
    rawDirFromCatalog = useSessionsHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return "";
        const proj = state.projectionsBySession?.[sid];
        const row = state.byId?.[sid];
        return asNonEmptyString(proj?.values?.workingDirectory) || asNonEmptyString(row?.projectionValues?.workingDirectory) || asNonEmptyString(proj?.workingDirectory) || asNonEmptyString(proj?.cwd) || asNonEmptyString(row?.workingDirectory) || asNonEmptyString(row?.cwd) || asNonEmptyString(row?.header?.cwd);
      } catch {
        return "";
      }
    });
  } catch {
    rawDirFromCatalog = "";
  }
  const dirFromCatalog = asNonEmptyString(rawDirFromCatalog);
  let workspace;
  try {
    workspace = useWorkspacesHook((state) => extractWorkspaceList(state).find(
      (row) => effectiveSessionId && Array.isArray(row?.sessionIds) && row.sessionIds.includes(effectiveSessionId)
    ));
  } catch {
    workspace = void 0;
  }
  const wsNameFromStore = asNonEmptyString(workspace?.title) || asNonEmptyString(workspace?.name);
  const wsPathFromStore = asNonEmptyString(workspace?.path) || asNonEmptyString(workspace?.rootPath);
  const workspaceId = asNonEmptyString(workspace?.workspaceId) || asNonEmptyString(workspace?.id);
  const environmentId = asNonEmptyString(workspace?.defaultEnvironmentId);
  let environmentRevision;
  try {
    environmentRevision = useEnvironmentsHook((rows) => {
      if (!environmentId || !Array.isArray(rows)) return "";
      const env = rows.find((row) => row.environmentId === environmentId);
      return env ? JSON.stringify([env.updatedAt, env.resources]) : "";
    });
  } catch {
    environmentRevision = "";
  }
  const workspaceRevision = workspaceId ? JSON.stringify([asNonEmptyString(workspace?.updatedAt), environmentId, asNonEmptyString(environmentRevision)]) : null;
  let rawTitleFromCatalog = "";
  try {
    rawTitleFromCatalog = useSessionsHook((state) => {
      try {
        const sid = effectiveSessionId;
        if (!sid || !state) return "";
        const row = state.byId?.[sid];
        return asNonEmptyString(row?.title) || asNonEmptyString(row?.displayTitle);
      } catch {
        return "";
      }
    });
  } catch {
    rawTitleFromCatalog = "";
  }
  const titleFromCatalog = asNonEmptyString(rawTitleFromCatalog);
  const sessionCwd = sessionRemote ? null : projectedCwd || dirFromCatalog || dirFromSession || wsPathFromStore || null;
  const sessionWorkspaceName = wsNameFromStore || titleFromCatalog || titleFromSession || null;
  const handleOpenSourceFileInDsh = (0, import_react15.useCallback)(
    async (absPath, line) => {
      if (sessionRemote) return false;
      const owner = typeof tabActions?.openResource === "function" ? tabActions : activeSidebarRightService;
      const openResource = owner?.openResource;
      if (typeof openResource !== "function") return false;
      const candidates = buildDshFileResourceAddresses({
        absPath,
        sessionId: effectiveSessionId || null,
        sessionCwd
      });
      const options = {
        revealIfOpened: true,
        ...paneId ? { paneId } : {},
        ...line && line > 0 ? { params: { line } } : {}
      };
      for (const address of candidates) {
        try {
          const result = openResource.call(owner, address, options);
          if (result && typeof result.then === "function") {
            await result;
          }
          return true;
        } catch {
        }
      }
      return false;
    },
    [effectiveSessionId, sessionCwd, sessionRemote, tabActions, paneId]
  );
  (0, import_react15.useEffect)(() => {
    ensureWorkbenchStylesMounted();
  }, []);
  (0, import_react15.useEffect)(() => {
    if (!tabActions || typeof tabActions.bindCommands !== "function") return;
    let disposer;
    try {
      disposer = tabActions.bindCommands({
        refresh: () => {
          window.dispatchEvent(new CustomEvent("dsh-git-workbench:refresh", {
            detail: { sessionId: effectiveSessionId }
          }));
        }
      });
    } catch {
      return;
    }
    if (typeof disposer === "function") {
      return () => {
        try {
          disposer();
        } catch {
        }
      };
    }
  }, [tabActions, effectiveSessionId]);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    "div",
    {
      style: {
        height: "100%",
        width: "100%",
        minHeight: 0,
        minWidth: 0,
        flex: "1 1 0%",
        display: "flex",
        overflow: "hidden"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        DshGitWorkbenchApp,
        {
          embedded: true,
          apiBase: API_BASE,
          sessionId: effectiveSessionId || null,
          sessionCwd,
          sessionWorkspaceName,
          sessionWorkspaceId: workspaceId || null,
          sessionWorkspaceRevision: workspaceRevision,
          sessionRemote,
          tabVisible,
          onOpenSourceFile: handleOpenSourceFileInDsh
        }
      )
    }
  );
}
function extractPathFromDshFileTarget(target) {
  if (!target || typeof target !== "object") return "";
  const obj = target;
  for (const key of ["path", "filePath", "relPath", "fullPath", "address"]) {
    const val = obj[key];
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return "";
}
var inject = ["slots", "locale", "sidebarRightTabs", "sidebarRight"];
function apply(ctx) {
  ctx.effect(() => ensureWorkbenchStylesMounted(), "dsh-git-workbench: runtime styles");
  activeSidebarRightService = ctx.sidebarRight ?? null;
  ctx.effect(() => () => {
    if (activeSidebarRightService === (ctx.sidebarRight ?? null)) {
      activeSidebarRightService = null;
    }
  }, "dsh-git-workbench: sidebarRight ref cleanup");
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-git-workbench: locale");
  const t = ctx.locale.bind(NS);
  const environments = workspaceEnvironments(ctx);
  ctx.effect(
    () => ctx.sidebarRightTabs.register({
      id: GIT_WORKBENCH_ID,
      kind: GIT_WORKBENCH_KIND,
      priority: "extension",
      title: () => t("title"),
      guide: [
        {
          id: "git-workbench",
          order: 60,
          title: () => t("guideTitle"),
          description: () => t("guideDescription"),
          icon: GitWorkbenchIcon
        }
      ]
    }),
    "dsh-git-workbench: right sidebar tab type"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.right.pane.tab",
      () => ctx.slots.register(
        {
          name: "sidebar.right.pane.tab",
          key: GIT_WORKBENCH_ID,
          locale: NS,
          inject: () => ({ hooks: { gitWorkbenchEnvironments: environments } })
        },
        GitWorkbenchTabBody
      )
    ),
    "dsh-git-workbench: right sidebar tab body"
  );
  ctx.effect(
    () => ctx.slots.inject(
      "sidebar.right.pane.tab.title",
      () => ctx.slots.register(
        {
          name: "sidebar.right.pane.tab.title",
          key: GIT_WORKBENCH_ID
        },
        GitWorkbenchTabTitle
      )
    ),
    "dsh-git-workbench: right sidebar tab title"
  );
  if (typeof ctx.inject === "function") {
    try {
      ctx.inject(["contextMenus"], (menuCtx) => {
        const reg = menuCtx.contextMenus?.register;
        if (typeof reg !== "function") return;
        menuCtx.effect(
          () => reg.call(menuCtx.contextMenus, {
            id: "dsh-git-workbench:locate-file",
            target: "file",
            order: 85,
            resolve: (target) => {
              const filePath = extractPathFromDshFileTarget(target);
              const file = target;
              const sessionId = asNonEmptyString(file?.sessionId);
              const paneId = asNonEmptyString(file?.paneId);
              if (!filePath || !sessionId) return [];
              return [{
                id: "dsh-git-workbench:locate-file",
                label: t("locateInGitWorkbench"),
                run: () => {
                  ctx.sidebarRight?.openTab?.(GIT_WORKBENCH_KIND, {
                    revealIfOpened: true,
                    ...paneId ? { paneId } : {}
                  });
                  setPendingFocusFile(filePath, sessionId);
                  window.dispatchEvent(
                    new CustomEvent("dsh-git-workbench:focus-file", {
                      detail: { path: filePath, sessionId }
                    })
                  );
                }
              }];
            }
          }),
          "dsh-git-workbench: DSH native file context menu"
        );
      });
    } catch {
    }
  }
}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/archive.js:
lucide-react/dist/esm/icons/arrow-down.js:
lucide-react/dist/esm/icons/arrow-left.js:
lucide-react/dist/esm/icons/arrow-right.js:
lucide-react/dist/esm/icons/arrow-up.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-left.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/chevrons-down-up.js:
lucide-react/dist/esm/icons/chevrons-up-down.js:
lucide-react/dist/esm/icons/circle-alert.js:
lucide-react/dist/esm/icons/circle-check.js:
lucide-react/dist/esm/icons/circle-x.js:
lucide-react/dist/esm/icons/columns-2.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/external-link.js:
lucide-react/dist/esm/icons/file-code-2.js:
lucide-react/dist/esm/icons/file-diff.js:
lucide-react/dist/esm/icons/folder-git-2.js:
lucide-react/dist/esm/icons/folder-open.js:
lucide-react/dist/esm/icons/folder-plus.js:
lucide-react/dist/esm/icons/folder-search.js:
lucide-react/dist/esm/icons/folder-tree.js:
lucide-react/dist/esm/icons/folder.js:
lucide-react/dist/esm/icons/funnel.js:
lucide-react/dist/esm/icons/git-commit-horizontal.js:
lucide-react/dist/esm/icons/git-branch.js:
lucide-react/dist/esm/icons/git-fork.js:
lucide-react/dist/esm/icons/git-merge.js:
lucide-react/dist/esm/icons/history.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/list.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/icons/minus.js:
lucide-react/dist/esm/icons/package.js:
lucide-react/dist/esm/icons/panel-left.js:
lucide-react/dist/esm/icons/pencil.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/rows-3.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/space.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/square-check-big.js:
lucide-react/dist/esm/icons/square.js:
lucide-react/dist/esm/icons/tag.js:
lucide-react/dist/esm/icons/terminal.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/icons/triangle-alert.js:
lucide-react/dist/esm/icons/upload.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.546.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

return module.exports; }, meta: () => ({ stylesheets: { "src/dsh/client.css": { text: () => ".dsh-git-workbench-root{--font-sans: \"Plus Jakarta Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;--font-mono: \"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;--color-black: #000;--color-white: #fff;--spacing: .25rem;--container-md: 28rem;--container-lg: 32rem;--container-xl: 36rem;--container-2xl: 42rem;--container-3xl: 48rem;--container-5xl: 64rem;--text-xs: .75rem;--text-xs--line-height: calc(1 / .75);--text-sm: .875rem;--text-sm--line-height: calc(1.25 / .875);--text-base: 1rem;--text-base--line-height: 1.5 ;--font-weight-medium: 500;--font-weight-semibold: 600;--tracking-tight: -.025em;--leading-tight: 1.25;--leading-snug: 1.375;--leading-relaxed: 1.625;--radius-md: .375rem;--radius-lg: .5rem;--animate-spin: spin 1s linear infinite;--default-transition-duration: .15s;--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1)}.dsh-git-workbench-root.pointer-events-none,.dsh-git-workbench-root .pointer-events-none{pointer-events:none}.dsh-git-workbench-root.visible,.dsh-git-workbench-root .visible{visibility:visible}.dsh-git-workbench-root.absolute,.dsh-git-workbench-root .absolute{position:absolute}.dsh-git-workbench-root.fixed,.dsh-git-workbench-root .fixed{position:fixed}.dsh-git-workbench-root.relative,.dsh-git-workbench-root .relative{position:relative}.dsh-git-workbench-root.static,.dsh-git-workbench-root .static{position:static}.dsh-git-workbench-root.sticky,.dsh-git-workbench-root .sticky{position:sticky}.dsh-git-workbench-root.inset-0,.dsh-git-workbench-root .inset-0{inset:0}.dsh-git-workbench-root.inset-y-0,.dsh-git-workbench-root .inset-y-0{inset-block:0px}.dsh-git-workbench-root.top-0,.dsh-git-workbench-root .top-0{top:0}.dsh-git-workbench-root.top-1\\/2,.dsh-git-workbench-root .top-1\\/2{top:50%}.dsh-git-workbench-root.top-7,.dsh-git-workbench-root .top-7{top:calc(var(--spacing) * 7)}.dsh-git-workbench-root.top-9,.dsh-git-workbench-root .top-9{top:calc(var(--spacing) * 9)}.dsh-git-workbench-root.right-0,.dsh-git-workbench-root .right-0{right:0}.dsh-git-workbench-root.right-3,.dsh-git-workbench-root .right-3{right:calc(var(--spacing) * 3)}.dsh-git-workbench-root.right-4,.dsh-git-workbench-root .right-4{right:calc(var(--spacing) * 4)}.dsh-git-workbench-root.bottom-3,.dsh-git-workbench-root .bottom-3{bottom:calc(var(--spacing) * 3)}.dsh-git-workbench-root.bottom-4,.dsh-git-workbench-root .bottom-4{bottom:calc(var(--spacing) * 4)}.dsh-git-workbench-root.bottom-7,.dsh-git-workbench-root .bottom-7{bottom:calc(var(--spacing) * 7)}.dsh-git-workbench-root.left-0,.dsh-git-workbench-root .left-0{left:0}.dsh-git-workbench-root.left-2,.dsh-git-workbench-root .left-2{left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.left-2\\.5,.dsh-git-workbench-root .left-2\\.5{left:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.z-10,.dsh-git-workbench-root .z-10{z-index:10}.dsh-git-workbench-root.z-20,.dsh-git-workbench-root .z-20{z-index:20}.dsh-git-workbench-root.z-30,.dsh-git-workbench-root .z-30{z-index:30}.dsh-git-workbench-root.z-40,.dsh-git-workbench-root .z-40{z-index:40}.dsh-git-workbench-root.z-50,.dsh-git-workbench-root .z-50{z-index:50}.dsh-git-workbench-root.mx-1,.dsh-git-workbench-root .mx-1{margin-inline:var(--spacing)}.dsh-git-workbench-root.mx-3,.dsh-git-workbench-root .mx-3{margin-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.my-1,.dsh-git-workbench-root .my-1{margin-block:var(--spacing)}.dsh-git-workbench-root.mt-0\\.5,.dsh-git-workbench-root .mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.dsh-git-workbench-root.mt-1,.dsh-git-workbench-root .mt-1{margin-top:var(--spacing)}.dsh-git-workbench-root.mt-1\\.5,.dsh-git-workbench-root .mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mt-2,.dsh-git-workbench-root .mt-2{margin-top:calc(var(--spacing) * 2)}.dsh-git-workbench-root.mr-0\\.5,.dsh-git-workbench-root .mr-0\\.5{margin-right:calc(var(--spacing) * .5)}.dsh-git-workbench-root.mr-1,.dsh-git-workbench-root .mr-1{margin-right:var(--spacing)}.dsh-git-workbench-root.mr-1\\.5,.dsh-git-workbench-root .mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mb-1\\.5,.dsh-git-workbench-root .mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.mb-2,.dsh-git-workbench-root .mb-2{margin-bottom:calc(var(--spacing) * 2)}.dsh-git-workbench-root.ml-1,.dsh-git-workbench-root .ml-1{margin-left:var(--spacing)}.dsh-git-workbench-root.ml-1\\.5,.dsh-git-workbench-root .ml-1\\.5{margin-left:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.ml-2,.dsh-git-workbench-root .ml-2{margin-left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.ml-auto,.dsh-git-workbench-root .ml-auto{margin-left:auto}.dsh-git-workbench-root.block,.dsh-git-workbench-root .block{display:block}.dsh-git-workbench-root.flex,.dsh-git-workbench-root .flex{display:flex}.dsh-git-workbench-root.grid,.dsh-git-workbench-root .grid{display:grid}.dsh-git-workbench-root.hidden,.dsh-git-workbench-root .hidden{display:none}.dsh-git-workbench-root.inline,.dsh-git-workbench-root .inline{display:inline}.dsh-git-workbench-root.inline-flex,.dsh-git-workbench-root .inline-flex{display:inline-flex}.dsh-git-workbench-root.h-0\\.5,.dsh-git-workbench-root .h-0\\.5{height:calc(var(--spacing) * .5)}.dsh-git-workbench-root.h-1,.dsh-git-workbench-root .h-1{height:var(--spacing)}.dsh-git-workbench-root.h-3,.dsh-git-workbench-root .h-3{height:calc(var(--spacing) * 3)}.dsh-git-workbench-root.h-3\\.5,.dsh-git-workbench-root .h-3\\.5{height:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.h-4,.dsh-git-workbench-root .h-4{height:calc(var(--spacing) * 4)}.dsh-git-workbench-root.h-5,.dsh-git-workbench-root .h-5{height:calc(var(--spacing) * 5)}.dsh-git-workbench-root.h-6,.dsh-git-workbench-root .h-6{height:calc(var(--spacing) * 6)}.dsh-git-workbench-root.h-7,.dsh-git-workbench-root .h-7{height:calc(var(--spacing) * 7)}.dsh-git-workbench-root.h-8,.dsh-git-workbench-root .h-8{height:calc(var(--spacing) * 8)}.dsh-git-workbench-root.h-9,.dsh-git-workbench-root .h-9{height:calc(var(--spacing) * 9)}.dsh-git-workbench-root.h-10,.dsh-git-workbench-root .h-10{height:calc(var(--spacing) * 10)}.dsh-git-workbench-root.h-\\[84vh\\],.dsh-git-workbench-root .h-\\[84vh\\]{height:84vh}.dsh-git-workbench-root.h-full,.dsh-git-workbench-root .h-full{height:100%}.dsh-git-workbench-root.h-screen,.dsh-git-workbench-root .h-screen{height:100vh}.dsh-git-workbench-root.max-h-36,.dsh-git-workbench-root .max-h-36{max-height:calc(var(--spacing) * 36)}.dsh-git-workbench-root.max-h-40,.dsh-git-workbench-root .max-h-40{max-height:calc(var(--spacing) * 40)}.dsh-git-workbench-root.max-h-48,.dsh-git-workbench-root .max-h-48{max-height:calc(var(--spacing) * 48)}.dsh-git-workbench-root.max-h-64,.dsh-git-workbench-root .max-h-64{max-height:calc(var(--spacing) * 64)}.dsh-git-workbench-root.max-h-72,.dsh-git-workbench-root .max-h-72{max-height:calc(var(--spacing) * 72)}.dsh-git-workbench-root.max-h-\\[36\\%\\],.dsh-git-workbench-root .max-h-\\[36\\%\\]{max-height:36%}.dsh-git-workbench-root.max-h-\\[48\\%\\],.dsh-git-workbench-root .max-h-\\[48\\%\\]{max-height:48%}.dsh-git-workbench-root.max-h-\\[52\\%\\],.dsh-git-workbench-root .max-h-\\[52\\%\\]{max-height:52%}.dsh-git-workbench-root.max-h-\\[85vh\\],.dsh-git-workbench-root .max-h-\\[85vh\\]{max-height:85vh}.dsh-git-workbench-root.max-h-\\[92vh\\],.dsh-git-workbench-root .max-h-\\[92vh\\]{max-height:92vh}.dsh-git-workbench-root.min-h-0,.dsh-git-workbench-root .min-h-0{min-height:0px}.dsh-git-workbench-root.min-h-\\[140px\\],.dsh-git-workbench-root .min-h-\\[140px\\]{min-height:140px}.dsh-git-workbench-root.min-h-\\[180px\\],.dsh-git-workbench-root .min-h-\\[180px\\]{min-height:180px}.dsh-git-workbench-root.w-1,.dsh-git-workbench-root .w-1{width:var(--spacing)}.dsh-git-workbench-root.w-3,.dsh-git-workbench-root .w-3{width:calc(var(--spacing) * 3)}.dsh-git-workbench-root.w-3\\.5,.dsh-git-workbench-root .w-3\\.5{width:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.w-4,.dsh-git-workbench-root .w-4{width:calc(var(--spacing) * 4)}.dsh-git-workbench-root.w-5,.dsh-git-workbench-root .w-5{width:calc(var(--spacing) * 5)}.dsh-git-workbench-root.w-6,.dsh-git-workbench-root .w-6{width:calc(var(--spacing) * 6)}.dsh-git-workbench-root.w-7,.dsh-git-workbench-root .w-7{width:calc(var(--spacing) * 7)}.dsh-git-workbench-root.w-8,.dsh-git-workbench-root .w-8{width:calc(var(--spacing) * 8)}.dsh-git-workbench-root.w-10,.dsh-git-workbench-root .w-10{width:calc(var(--spacing) * 10)}.dsh-git-workbench-root.w-12,.dsh-git-workbench-root .w-12{width:calc(var(--spacing) * 12)}.dsh-git-workbench-root.w-14,.dsh-git-workbench-root .w-14{width:calc(var(--spacing) * 14)}.dsh-git-workbench-root.w-16,.dsh-git-workbench-root .w-16{width:calc(var(--spacing) * 16)}.dsh-git-workbench-root.w-24,.dsh-git-workbench-root .w-24{width:calc(var(--spacing) * 24)}.dsh-git-workbench-root.w-28,.dsh-git-workbench-root .w-28{width:calc(var(--spacing) * 28)}.dsh-git-workbench-root.w-32,.dsh-git-workbench-root .w-32{width:calc(var(--spacing) * 32)}.dsh-git-workbench-root.w-36,.dsh-git-workbench-root .w-36{width:calc(var(--spacing) * 36)}.dsh-git-workbench-root.w-44,.dsh-git-workbench-root .w-44{width:calc(var(--spacing) * 44)}.dsh-git-workbench-root.w-52,.dsh-git-workbench-root .w-52{width:calc(var(--spacing) * 52)}.dsh-git-workbench-root.w-60,.dsh-git-workbench-root .w-60{width:calc(var(--spacing) * 60)}.dsh-git-workbench-root.w-64,.dsh-git-workbench-root .w-64{width:calc(var(--spacing) * 64)}.dsh-git-workbench-root.w-\\[280px\\],.dsh-git-workbench-root .w-\\[280px\\]{width:280px}.dsh-git-workbench-root.w-\\[290px\\],.dsh-git-workbench-root .w-\\[290px\\]{width:290px}.dsh-git-workbench-root.w-\\[340px\\],.dsh-git-workbench-root .w-\\[340px\\]{width:340px}.dsh-git-workbench-root.w-\\[460px\\],.dsh-git-workbench-root .w-\\[460px\\]{width:460px}.dsh-git-workbench-root.w-full,.dsh-git-workbench-root .w-full{width:100%}.dsh-git-workbench-root.w-screen,.dsh-git-workbench-root .w-screen{width:100vw}.dsh-git-workbench-root.max-w-2xl,.dsh-git-workbench-root .max-w-2xl{max-width:var(--container-2xl)}.dsh-git-workbench-root.max-w-3xl,.dsh-git-workbench-root .max-w-3xl{max-width:var(--container-3xl)}.dsh-git-workbench-root.max-w-5xl,.dsh-git-workbench-root .max-w-5xl{max-width:var(--container-5xl)}.dsh-git-workbench-root.max-w-\\[70px\\],.dsh-git-workbench-root .max-w-\\[70px\\]{max-width:70px}.dsh-git-workbench-root.max-w-\\[130px\\],.dsh-git-workbench-root .max-w-\\[130px\\]{max-width:130px}.dsh-git-workbench-root.max-w-\\[140px\\],.dsh-git-workbench-root .max-w-\\[140px\\]{max-width:140px}.dsh-git-workbench-root.max-w-\\[160px\\],.dsh-git-workbench-root .max-w-\\[160px\\]{max-width:160px}.dsh-git-workbench-root.max-w-\\[260px\\],.dsh-git-workbench-root .max-w-\\[260px\\]{max-width:260px}.dsh-git-workbench-root.max-w-\\[280px\\],.dsh-git-workbench-root .max-w-\\[280px\\]{max-width:280px}.dsh-git-workbench-root.max-w-\\[300px\\],.dsh-git-workbench-root .max-w-\\[300px\\]{max-width:300px}.dsh-git-workbench-root.max-w-\\[360px\\],.dsh-git-workbench-root .max-w-\\[360px\\]{max-width:360px}.dsh-git-workbench-root.max-w-\\[calc\\(100vw-24px\\)\\],.dsh-git-workbench-root .max-w-\\[calc\\(100vw-24px\\)\\]{max-width:calc(100vw - 24px)}.dsh-git-workbench-root.max-w-full,.dsh-git-workbench-root .max-w-full{max-width:100%}.dsh-git-workbench-root.max-w-lg,.dsh-git-workbench-root .max-w-lg{max-width:var(--container-lg)}.dsh-git-workbench-root.max-w-md,.dsh-git-workbench-root .max-w-md{max-width:var(--container-md)}.dsh-git-workbench-root.max-w-xl,.dsh-git-workbench-root .max-w-xl{max-width:var(--container-xl)}.dsh-git-workbench-root.min-w-0,.dsh-git-workbench-root .min-w-0{min-width:0px}.dsh-git-workbench-root.min-w-\\[140px\\],.dsh-git-workbench-root .min-w-\\[140px\\]{min-width:140px}.dsh-git-workbench-root.min-w-\\[180px\\],.dsh-git-workbench-root .min-w-\\[180px\\]{min-width:180px}.dsh-git-workbench-root.min-w-\\[200px\\],.dsh-git-workbench-root .min-w-\\[200px\\]{min-width:200px}.dsh-git-workbench-root.min-w-\\[600px\\],.dsh-git-workbench-root .min-w-\\[600px\\]{min-width:600px}.dsh-git-workbench-root.min-w-full,.dsh-git-workbench-root .min-w-full{min-width:100%}.dsh-git-workbench-root.flex-1,.dsh-git-workbench-root .flex-1{flex:1}.dsh-git-workbench-root.shrink-0,.dsh-git-workbench-root .shrink-0{flex-shrink:0}.dsh-git-workbench-root.border-collapse,.dsh-git-workbench-root .border-collapse{border-collapse:collapse}.dsh-git-workbench-root.-translate-y-1\\/2,.dsh-git-workbench-root .-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.dsh-git-workbench-root.animate-spin,.dsh-git-workbench-root .animate-spin{animation:var(--animate-spin)}.dsh-git-workbench-root.cursor-col-resize,.dsh-git-workbench-root .cursor-col-resize{cursor:col-resize}.dsh-git-workbench-root.cursor-default,.dsh-git-workbench-root .cursor-default{cursor:default}.dsh-git-workbench-root.cursor-not-allowed,.dsh-git-workbench-root .cursor-not-allowed{cursor:not-allowed}.dsh-git-workbench-root.cursor-pointer,.dsh-git-workbench-root .cursor-pointer{cursor:pointer}.dsh-git-workbench-root.cursor-row-resize,.dsh-git-workbench-root .cursor-row-resize{cursor:row-resize}.dsh-git-workbench-root.resize,.dsh-git-workbench-root .resize{resize:both}.dsh-git-workbench-root.resize-none,.dsh-git-workbench-root .resize-none{resize:none}.dsh-git-workbench-root.grid-cols-1,.dsh-git-workbench-root .grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-2,.dsh-git-workbench-root .grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-3,.dsh-git-workbench-root .grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.dsh-git-workbench-root.grid-cols-4,.dsh-git-workbench-root .grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.dsh-git-workbench-root.flex-col,.dsh-git-workbench-root .flex-col{flex-direction:column}.dsh-git-workbench-root.flex-row,.dsh-git-workbench-root .flex-row{flex-direction:row}.dsh-git-workbench-root.flex-wrap,.dsh-git-workbench-root .flex-wrap{flex-wrap:wrap}.dsh-git-workbench-root.items-center,.dsh-git-workbench-root .items-center{align-items:center}.dsh-git-workbench-root.items-start,.dsh-git-workbench-root .items-start{align-items:flex-start}.dsh-git-workbench-root.justify-between,.dsh-git-workbench-root .justify-between{justify-content:space-between}.dsh-git-workbench-root.justify-center,.dsh-git-workbench-root .justify-center{justify-content:center}.dsh-git-workbench-root.justify-end,.dsh-git-workbench-root .justify-end{justify-content:flex-end}.dsh-git-workbench-root.gap-0\\.5,.dsh-git-workbench-root .gap-0\\.5{gap:calc(var(--spacing) * .5)}.dsh-git-workbench-root.gap-1,.dsh-git-workbench-root .gap-1{gap:var(--spacing)}.dsh-git-workbench-root.gap-1\\.5,.dsh-git-workbench-root .gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.gap-2,.dsh-git-workbench-root .gap-2{gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root.gap-2\\.5,.dsh-git-workbench-root .gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.gap-3,.dsh-git-workbench-root .gap-3{gap:calc(var(--spacing) * 3)}.dsh-git-workbench-root.gap-5,.dsh-git-workbench-root .gap-5{gap:calc(var(--spacing) * 5)}.dsh-git-workbench-root:where(.space-y-0\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-1>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-1>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-1\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-2>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-2>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-2\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-3>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-3>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-3\\.5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-3\\.5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 3.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3.5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-4>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-4>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root:where(.space-y-5>:not(:last-child)),.dsh-git-workbench-root :where(.space-y-5>:not(:last-child)){--tw-space-y-reverse: 0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.dsh-git-workbench-root.gap-x-3,.dsh-git-workbench-root .gap-x-3{column-gap:calc(var(--spacing) * 3)}.dsh-git-workbench-root.gap-y-1,.dsh-git-workbench-root .gap-y-1{row-gap:var(--spacing)}.dsh-git-workbench-root.gap-y-2,.dsh-git-workbench-root .gap-y-2{row-gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root:where(.divide-x>:not(:last-child)),.dsh-git-workbench-root :where(.divide-x>:not(:last-child)){--tw-divide-x-reverse: 0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.dsh-git-workbench-root:where(.divide-y>:not(:last-child)),.dsh-git-workbench-root :where(.divide-y>:not(:last-child)){--tw-divide-y-reverse: 0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}.dsh-git-workbench-root:where(.divide-\\[\\#2B2D30\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#2B2D30\\]>:not(:last-child)){border-color:#2b2d30}.dsh-git-workbench-root:where(.divide-\\[\\#2B2D30\\]\\/40>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#2B2D30\\]\\/40>:not(:last-child)){border-color:color-mix(in oklab,#2B2D30 40%,transparent)}.dsh-git-workbench-root:where(.divide-\\[\\#393B40\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#393B40\\]>:not(:last-child)){border-color:#393b40}.dsh-git-workbench-root:where(.divide-\\[\\#323438\\]>:not(:last-child)),.dsh-git-workbench-root :where(.divide-\\[\\#323438\\]>:not(:last-child)){border-color:#323438}.dsh-git-workbench-root.truncate,.dsh-git-workbench-root .truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dsh-git-workbench-root.overflow-auto,.dsh-git-workbench-root .overflow-auto{overflow:auto}.dsh-git-workbench-root.overflow-hidden,.dsh-git-workbench-root .overflow-hidden{overflow:hidden}.dsh-git-workbench-root.overflow-x-auto,.dsh-git-workbench-root .overflow-x-auto{overflow-x:auto}.dsh-git-workbench-root.overflow-y-auto,.dsh-git-workbench-root .overflow-y-auto{overflow-y:auto}.dsh-git-workbench-root.rounded,.dsh-git-workbench-root .rounded{border-radius:.25rem}.dsh-git-workbench-root.rounded-\\[2px\\],.dsh-git-workbench-root .rounded-\\[2px\\]{border-radius:2px}.dsh-git-workbench-root.rounded-\\[3px\\],.dsh-git-workbench-root .rounded-\\[3px\\]{border-radius:3px}.dsh-git-workbench-root.rounded-lg,.dsh-git-workbench-root .rounded-lg{border-radius:var(--radius-lg)}.dsh-git-workbench-root.rounded-md,.dsh-git-workbench-root .rounded-md{border-radius:var(--radius-md)}.dsh-git-workbench-root.border,.dsh-git-workbench-root .border{border-style:var(--tw-border-style);border-width:1px}.dsh-git-workbench-root.border-y,.dsh-git-workbench-root .border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.dsh-git-workbench-root.border-t,.dsh-git-workbench-root .border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.dsh-git-workbench-root.border-r,.dsh-git-workbench-root .border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.dsh-git-workbench-root.border-b,.dsh-git-workbench-root .border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.dsh-git-workbench-root.border-b-2,.dsh-git-workbench-root .border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.dsh-git-workbench-root.border-l,.dsh-git-workbench-root .border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.dsh-git-workbench-root.border-\\[\\#2F3136\\],.dsh-git-workbench-root .border-\\[\\#2F3136\\]{border-color:#2f3136}.dsh-git-workbench-root.border-\\[\\#4E5157\\],.dsh-git-workbench-root .border-\\[\\#4E5157\\]{border-color:#4e5157}.dsh-git-workbench-root.border-\\[\\#393B40\\],.dsh-git-workbench-root .border-\\[\\#393B40\\]{border-color:#393b40}.dsh-git-workbench-root.border-\\[\\#393B40\\]\\/80,.dsh-git-workbench-root .border-\\[\\#393B40\\]\\/80{border-color:color-mix(in oklab,#393B40 80%,transparent)}.dsh-git-workbench-root.border-\\[\\#3574F0\\],.dsh-git-workbench-root .border-\\[\\#3574F0\\]{border-color:#3574f0}.dsh-git-workbench-root.border-\\[\\#3574F0\\]\\/40,.dsh-git-workbench-root .border-\\[\\#3574F0\\]\\/40{border-color:color-mix(in oklab,#3574F0 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#3574F0\\]\\/50,.dsh-git-workbench-root .border-\\[\\#3574F0\\]\\/50{border-color:color-mix(in oklab,#3574F0 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#9876AA\\]\\/50,.dsh-git-workbench-root .border-\\[\\#9876AA\\]\\/50{border-color:color-mix(in oklab,#9876AA 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#26282E\\],.dsh-git-workbench-root .border-\\[\\#26282E\\]{border-color:#26282e}.dsh-git-workbench-root.border-\\[\\#43454A\\],.dsh-git-workbench-root .border-\\[\\#43454A\\]{border-color:#43454a}.dsh-git-workbench-root.border-\\[\\#45484F\\],.dsh-git-workbench-root .border-\\[\\#45484F\\]{border-color:#45484f}.dsh-git-workbench-root.border-\\[\\#57965C\\]\\/50,.dsh-git-workbench-root .border-\\[\\#57965C\\]\\/50{border-color:color-mix(in oklab,#57965C 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#323438\\],.dsh-git-workbench-root .border-\\[\\#323438\\]{border-color:#323438}.dsh-git-workbench-root.border-\\[\\#E0A545\\]\\/40,.dsh-git-workbench-root .border-\\[\\#E0A545\\]\\/40{border-color:color-mix(in oklab,#E0A545 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#E0A545\\]\\/50,.dsh-git-workbench-root .border-\\[\\#E0A545\\]\\/50{border-color:color-mix(in oklab,#E0A545 50%,transparent)}.dsh-git-workbench-root.border-\\[\\#F75464\\]\\/40,.dsh-git-workbench-root .border-\\[\\#F75464\\]\\/40{border-color:color-mix(in oklab,#F75464 40%,transparent)}.dsh-git-workbench-root.border-\\[\\#F75464\\]\\/50,.dsh-git-workbench-root .border-\\[\\#F75464\\]\\/50{border-color:color-mix(in oklab,#F75464 50%,transparent)}.dsh-git-workbench-root.border-transparent,.dsh-git-workbench-root .border-transparent{border-color:transparent}.dsh-git-workbench-root.bg-\\[\\#1B1C1F\\],.dsh-git-workbench-root .bg-\\[\\#1B1C1F\\]{background-color:#1b1c1f}.dsh-git-workbench-root.bg-\\[\\#1E1F22\\],.dsh-git-workbench-root .bg-\\[\\#1E1F22\\]{background-color:#1e1f22}.dsh-git-workbench-root.bg-\\[\\#2B2D30\\],.dsh-git-workbench-root .bg-\\[\\#2B2D30\\]{background-color:#2b2d30}.dsh-git-workbench-root.bg-\\[\\#2E436E\\],.dsh-git-workbench-root .bg-\\[\\#2E436E\\]{background-color:#2e436e}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/30,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/30{background-color:color-mix(in oklab,#2E436E 30%,transparent)}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/35{background-color:color-mix(in oklab,#2E436E 35%,transparent)}.dsh-git-workbench-root.bg-\\[\\#2E436E\\]\\/65,.dsh-git-workbench-root .bg-\\[\\#2E436E\\]\\/65{background-color:color-mix(in oklab,#2E436E 65%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3A311D\\],.dsh-git-workbench-root .bg-\\[\\#3A311D\\]{background-color:#3a311d}.dsh-git-workbench-root.bg-\\[\\#3A311D\\]\\/60,.dsh-git-workbench-root .bg-\\[\\#3A311D\\]\\/60{background-color:color-mix(in oklab,#3A311D 60%,transparent)}.dsh-git-workbench-root.bg-\\[\\#191A1D\\],.dsh-git-workbench-root .bg-\\[\\#191A1D\\]{background-color:#191a1d}.dsh-git-workbench-root.bg-\\[\\#393B40\\],.dsh-git-workbench-root .bg-\\[\\#393B40\\]{background-color:#393b40}.dsh-git-workbench-root.bg-\\[\\#548AF7\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#548AF7\\]\\/15{background-color:color-mix(in oklab,#548AF7 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3574F0\\],.dsh-git-workbench-root .bg-\\[\\#3574F0\\]{background-color:#3574f0}.dsh-git-workbench-root.bg-\\[\\#3574F0\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#3574F0\\]\\/15{background-color:color-mix(in oklab,#3574F0 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#3574F0\\]\\/25,.dsh-git-workbench-root .bg-\\[\\#3574F0\\]\\/25{background-color:color-mix(in oklab,#3574F0 25%,transparent)}.dsh-git-workbench-root.bg-\\[\\#9876AA\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#9876AA\\]\\/20{background-color:color-mix(in oklab,#9876AA 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#26282E\\],.dsh-git-workbench-root .bg-\\[\\#26282E\\]{background-color:#26282e}.dsh-git-workbench-root.bg-\\[\\#48272B\\],.dsh-git-workbench-root .bg-\\[\\#48272B\\]{background-color:#48272b}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/50,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/50{background-color:color-mix(in oklab,#48272B 50%,transparent)}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/60,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/60{background-color:color-mix(in oklab,#48272B 60%,transparent)}.dsh-git-workbench-root.bg-\\[\\#48272B\\]\\/70,.dsh-git-workbench-root .bg-\\[\\#48272B\\]\\/70{background-color:color-mix(in oklab,#48272B 70%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\],.dsh-git-workbench-root .bg-\\[\\#57965C\\]{background-color:#57965c}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/15{background-color:color-mix(in oklab,#57965C 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/20{background-color:color-mix(in oklab,#57965C 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#57965C\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#57965C\\]\\/35{background-color:color-mix(in oklab,#57965C 35%,transparent)}.dsh-git-workbench-root.bg-\\[\\#222429\\],.dsh-git-workbench-root .bg-\\[\\#222429\\]{background-color:#222429}.dsh-git-workbench-root.bg-\\[\\#252629\\],.dsh-git-workbench-root .bg-\\[\\#252629\\]{background-color:#252629}.dsh-git-workbench-root.bg-\\[\\#294436\\]\\/50,.dsh-git-workbench-root .bg-\\[\\#294436\\]\\/50{background-color:color-mix(in oklab,#294436 50%,transparent)}.dsh-git-workbench-root.bg-\\[\\#323438\\],.dsh-git-workbench-root .bg-\\[\\#323438\\]{background-color:#323438}.dsh-git-workbench-root.bg-\\[\\#D97706\\],.dsh-git-workbench-root .bg-\\[\\#D97706\\]{background-color:#d97706}.dsh-git-workbench-root.bg-\\[\\#E0A545\\],.dsh-git-workbench-root .bg-\\[\\#E0A545\\]{background-color:#e0a545}.dsh-git-workbench-root.bg-\\[\\#E0A545\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#E0A545\\]\\/15{background-color:color-mix(in oklab,#E0A545 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\],.dsh-git-workbench-root .bg-\\[\\#F75464\\]{background-color:#f75464}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/15,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/15{background-color:color-mix(in oklab,#F75464 15%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/20,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/20{background-color:color-mix(in oklab,#F75464 20%,transparent)}.dsh-git-workbench-root.bg-\\[\\#F75464\\]\\/35,.dsh-git-workbench-root .bg-\\[\\#F75464\\]\\/35{background-color:color-mix(in oklab,#F75464 35%,transparent)}.dsh-git-workbench-root.bg-black\\/60,.dsh-git-workbench-root .bg-black\\/60{background-color:color-mix(in srgb,#000 60%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 60%,transparent)}}.dsh-git-workbench-root.bg-black\\/65,.dsh-git-workbench-root .bg-black\\/65{background-color:color-mix(in srgb,#000 65%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 65%,transparent)}}.dsh-git-workbench-root.bg-black\\/70,.dsh-git-workbench-root .bg-black\\/70{background-color:color-mix(in srgb,#000 70%,transparent);@supports (color: color-mix(in lab,red,red)){background-color:color-mix(in oklab,var(--color-black) 70%,transparent)}}.dsh-git-workbench-root.bg-transparent,.dsh-git-workbench-root .bg-transparent{background-color:transparent}.dsh-git-workbench-root.p-0\\.5,.dsh-git-workbench-root .p-0\\.5{padding:calc(var(--spacing) * .5)}.dsh-git-workbench-root.p-1,.dsh-git-workbench-root .p-1{padding:var(--spacing)}.dsh-git-workbench-root.p-2,.dsh-git-workbench-root .p-2{padding:calc(var(--spacing) * 2)}.dsh-git-workbench-root.p-2\\.5,.dsh-git-workbench-root .p-2\\.5{padding:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.p-3,.dsh-git-workbench-root .p-3{padding:calc(var(--spacing) * 3)}.dsh-git-workbench-root.p-4,.dsh-git-workbench-root .p-4{padding:calc(var(--spacing) * 4)}.dsh-git-workbench-root.p-5,.dsh-git-workbench-root .p-5{padding:calc(var(--spacing) * 5)}.dsh-git-workbench-root.p-6,.dsh-git-workbench-root .p-6{padding:calc(var(--spacing) * 6)}.dsh-git-workbench-root.px-0\\.5,.dsh-git-workbench-root .px-0\\.5{padding-inline:calc(var(--spacing) * .5)}.dsh-git-workbench-root.px-1,.dsh-git-workbench-root .px-1{padding-inline:var(--spacing)}.dsh-git-workbench-root.px-1\\.5,.dsh-git-workbench-root .px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.px-2,.dsh-git-workbench-root .px-2{padding-inline:calc(var(--spacing) * 2)}.dsh-git-workbench-root.px-2\\.5,.dsh-git-workbench-root .px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.px-3,.dsh-git-workbench-root .px-3{padding-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.px-3\\.5,.dsh-git-workbench-root .px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.px-4,.dsh-git-workbench-root .px-4{padding-inline:calc(var(--spacing) * 4)}.dsh-git-workbench-root.py-0\\.5,.dsh-git-workbench-root .py-0\\.5{padding-block:calc(var(--spacing) * .5)}.dsh-git-workbench-root.py-1,.dsh-git-workbench-root .py-1{padding-block:var(--spacing)}.dsh-git-workbench-root.py-1\\.5,.dsh-git-workbench-root .py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.dsh-git-workbench-root.py-2,.dsh-git-workbench-root .py-2{padding-block:calc(var(--spacing) * 2)}.dsh-git-workbench-root.py-2\\.5,.dsh-git-workbench-root .py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.py-3,.dsh-git-workbench-root .py-3{padding-block:calc(var(--spacing) * 3)}.dsh-git-workbench-root.py-4,.dsh-git-workbench-root .py-4{padding-block:calc(var(--spacing) * 4)}.dsh-git-workbench-root.py-12,.dsh-git-workbench-root .py-12{padding-block:calc(var(--spacing) * 12)}.dsh-git-workbench-root.pt-0\\.5,.dsh-git-workbench-root .pt-0\\.5{padding-top:calc(var(--spacing) * .5)}.dsh-git-workbench-root.pt-1,.dsh-git-workbench-root .pt-1{padding-top:var(--spacing)}.dsh-git-workbench-root.pt-2,.dsh-git-workbench-root .pt-2{padding-top:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pr-1,.dsh-git-workbench-root .pr-1{padding-right:var(--spacing)}.dsh-git-workbench-root.pr-2,.dsh-git-workbench-root .pr-2{padding-right:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pr-2\\.5,.dsh-git-workbench-root .pr-2\\.5{padding-right:calc(var(--spacing) * 2.5)}.dsh-git-workbench-root.pr-3,.dsh-git-workbench-root .pr-3{padding-right:calc(var(--spacing) * 3)}.dsh-git-workbench-root.pr-6,.dsh-git-workbench-root .pr-6{padding-right:calc(var(--spacing) * 6)}.dsh-git-workbench-root.pl-2,.dsh-git-workbench-root .pl-2{padding-left:calc(var(--spacing) * 2)}.dsh-git-workbench-root.pl-3,.dsh-git-workbench-root .pl-3{padding-left:calc(var(--spacing) * 3)}.dsh-git-workbench-root.pl-3\\.5,.dsh-git-workbench-root .pl-3\\.5{padding-left:calc(var(--spacing) * 3.5)}.dsh-git-workbench-root.pl-4,.dsh-git-workbench-root .pl-4{padding-left:calc(var(--spacing) * 4)}.dsh-git-workbench-root.pl-5,.dsh-git-workbench-root .pl-5{padding-left:calc(var(--spacing) * 5)}.dsh-git-workbench-root.pl-6,.dsh-git-workbench-root .pl-6{padding-left:calc(var(--spacing) * 6)}.dsh-git-workbench-root.pl-8,.dsh-git-workbench-root .pl-8{padding-left:calc(var(--spacing) * 8)}.dsh-git-workbench-root.pl-24,.dsh-git-workbench-root .pl-24{padding-left:calc(var(--spacing) * 24)}.dsh-git-workbench-root.text-center,.dsh-git-workbench-root .text-center{text-align:center}.dsh-git-workbench-root.text-left,.dsh-git-workbench-root .text-left{text-align:left}.dsh-git-workbench-root.text-right,.dsh-git-workbench-root .text-right{text-align:right}.dsh-git-workbench-root.font-mono,.dsh-git-workbench-root .font-mono{font-family:var(--font-mono)}.dsh-git-workbench-root.font-sans,.dsh-git-workbench-root .font-sans{font-family:var(--font-sans)}.dsh-git-workbench-root.text-base,.dsh-git-workbench-root .text-base{font-size:var(--text-base);line-height:var(--tw-leading, var(--text-base--line-height))}.dsh-git-workbench-root.text-sm,.dsh-git-workbench-root .text-sm{font-size:var(--text-sm);line-height:var(--tw-leading, var(--text-sm--line-height))}.dsh-git-workbench-root.text-xs,.dsh-git-workbench-root .text-xs{font-size:var(--text-xs);line-height:var(--tw-leading, var(--text-xs--line-height))}.dsh-git-workbench-root.text-\\[10px\\],.dsh-git-workbench-root .text-\\[10px\\]{font-size:10px}.dsh-git-workbench-root.text-\\[11px\\],.dsh-git-workbench-root .text-\\[11px\\]{font-size:11px}.dsh-git-workbench-root.text-\\[12px\\],.dsh-git-workbench-root .text-\\[12px\\]{font-size:12px}.dsh-git-workbench-root.leading-5,.dsh-git-workbench-root .leading-5{--tw-leading: calc(var(--spacing) * 5);line-height:calc(var(--spacing) * 5)}.dsh-git-workbench-root.leading-none,.dsh-git-workbench-root .leading-none{--tw-leading: 1;line-height:1}.dsh-git-workbench-root.leading-relaxed,.dsh-git-workbench-root .leading-relaxed{--tw-leading: var(--leading-relaxed);line-height:var(--leading-relaxed)}.dsh-git-workbench-root.leading-snug,.dsh-git-workbench-root .leading-snug{--tw-leading: var(--leading-snug);line-height:var(--leading-snug)}.dsh-git-workbench-root.leading-tight,.dsh-git-workbench-root .leading-tight{--tw-leading: var(--leading-tight);line-height:var(--leading-tight)}.dsh-git-workbench-root.font-medium,.dsh-git-workbench-root .font-medium{--tw-font-weight: var(--font-weight-medium);font-weight:var(--font-weight-medium)}.dsh-git-workbench-root.font-semibold,.dsh-git-workbench-root .font-semibold{--tw-font-weight: var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.dsh-git-workbench-root.tracking-tight,.dsh-git-workbench-root .tracking-tight{--tw-tracking: var(--tracking-tight);letter-spacing:var(--tracking-tight)}.dsh-git-workbench-root.break-words,.dsh-git-workbench-root .break-words{overflow-wrap:break-word}.dsh-git-workbench-root.break-all,.dsh-git-workbench-root .break-all{word-break:break-all}.dsh-git-workbench-root.whitespace-nowrap,.dsh-git-workbench-root .whitespace-nowrap{white-space:nowrap}.dsh-git-workbench-root.whitespace-pre,.dsh-git-workbench-root .whitespace-pre{white-space:pre}.dsh-git-workbench-root.whitespace-pre-wrap,.dsh-git-workbench-root .whitespace-pre-wrap{white-space:pre-wrap}.dsh-git-workbench-root.text-\\[\\#1E1F22\\],.dsh-git-workbench-root .text-\\[\\#1E1F22\\]{color:#1e1f22}.dsh-git-workbench-root.text-\\[\\#4E5157\\],.dsh-git-workbench-root .text-\\[\\#4E5157\\]{color:#4e5157}.dsh-git-workbench-root.text-\\[\\#6F737A\\],.dsh-git-workbench-root .text-\\[\\#6F737A\\]{color:#6f737a}.dsh-git-workbench-root.text-\\[\\#9DA0A8\\],.dsh-git-workbench-root .text-\\[\\#9DA0A8\\]{color:#9da0a8}.dsh-git-workbench-root.text-\\[\\#9DC0FA\\],.dsh-git-workbench-root .text-\\[\\#9DC0FA\\]{color:#9dc0fa}.dsh-git-workbench-root.text-\\[\\#83ABFF\\],.dsh-git-workbench-root .text-\\[\\#83ABFF\\]{color:#83abff}.dsh-git-workbench-root.text-\\[\\#86C78B\\],.dsh-git-workbench-root .text-\\[\\#86C78B\\]{color:#86c78b}.dsh-git-workbench-root.text-\\[\\#548AF7\\],.dsh-git-workbench-root .text-\\[\\#548AF7\\]{color:#548af7}.dsh-git-workbench-root.text-\\[\\#868A91\\],.dsh-git-workbench-root .text-\\[\\#868A91\\]{color:#868a91}.dsh-git-workbench-root.text-\\[\\#3574F0\\],.dsh-git-workbench-root .text-\\[\\#3574F0\\]{color:#3574f0}.dsh-git-workbench-root.text-\\[\\#9876AA\\],.dsh-git-workbench-root .text-\\[\\#9876AA\\]{color:#9876aa}.dsh-git-workbench-root.text-\\[\\#57965C\\],.dsh-git-workbench-root .text-\\[\\#57965C\\]{color:#57965c}.dsh-git-workbench-root.text-\\[\\#ADB0B7\\],.dsh-git-workbench-root .text-\\[\\#ADB0B7\\]{color:#adb0b7}.dsh-git-workbench-root.text-\\[\\#B388FF\\],.dsh-git-workbench-root .text-\\[\\#B388FF\\]{color:#b388ff}.dsh-git-workbench-root.text-\\[\\#C4A56B\\],.dsh-git-workbench-root .text-\\[\\#C4A56B\\]{color:#c4a56b}.dsh-git-workbench-root.text-\\[\\#C6A8D6\\],.dsh-git-workbench-root .text-\\[\\#C6A8D6\\]{color:#c6a8d6}.dsh-git-workbench-root.text-\\[\\#C8CCD4\\],.dsh-git-workbench-root .text-\\[\\#C8CCD4\\]{color:#c8ccd4}.dsh-git-workbench-root.text-\\[\\#D16969\\],.dsh-git-workbench-root .text-\\[\\#D16969\\]{color:#d16969}.dsh-git-workbench-root.text-\\[\\#DFE1E5\\],.dsh-git-workbench-root .text-\\[\\#DFE1E5\\]{color:#dfe1e5}.dsh-git-workbench-root.text-\\[\\#E0A545\\],.dsh-git-workbench-root .text-\\[\\#E0A545\\]{color:#e0a545}.dsh-git-workbench-root.text-\\[\\#E2B761\\],.dsh-git-workbench-root .text-\\[\\#E2B761\\]{color:#e2b761}.dsh-git-workbench-root.text-\\[\\#F75464\\],.dsh-git-workbench-root .text-\\[\\#F75464\\]{color:#f75464}.dsh-git-workbench-root.text-\\[\\#FF8A95\\],.dsh-git-workbench-root .text-\\[\\#FF8A95\\]{color:#ff8a95}.dsh-git-workbench-root.text-white,.dsh-git-workbench-root .text-white{color:var(--color-white)}.dsh-git-workbench-root.tabular-nums,.dsh-git-workbench-root .tabular-nums{--tw-numeric-spacing: tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.dsh-git-workbench-root.line-through,.dsh-git-workbench-root .line-through{text-decoration-line:line-through}.dsh-git-workbench-root.accent-\\[\\#3574F0\\],.dsh-git-workbench-root .accent-\\[\\#3574F0\\]{accent-color:#3574F0}.dsh-git-workbench-root.opacity-0,.dsh-git-workbench-root .opacity-0{opacity:0%}.dsh-git-workbench-root.opacity-40,.dsh-git-workbench-root .opacity-40{opacity:40%}.dsh-git-workbench-root.opacity-45,.dsh-git-workbench-root .opacity-45{opacity:45%}.dsh-git-workbench-root.opacity-50,.dsh-git-workbench-root .opacity-50{opacity:50%}.dsh-git-workbench-root.opacity-100,.dsh-git-workbench-root .opacity-100{opacity:100%}.dsh-git-workbench-root.shadow-2xl,.dsh-git-workbench-root .shadow-2xl{--tw-shadow: 0 25px 50px -12px var(--tw-shadow-color, rgb(0 0 0 / .25));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.dsh-git-workbench-root.shadow-xl,.dsh-git-workbench-root .shadow-xl{--tw-shadow: 0 20px 25px -5px var(--tw-shadow-color, rgb(0 0 0 / .1)), 0 8px 10px -6px var(--tw-shadow-color, rgb(0 0 0 / .1));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.dsh-git-workbench-root.blur,.dsh-git-workbench-root .blur{--tw-blur: blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.dsh-git-workbench-root.filter,.dsh-git-workbench-root .filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.dsh-git-workbench-root.transition-all,.dsh-git-workbench-root .transition-all{transition-property:all;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.transition-colors,.dsh-git-workbench-root .transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.transition-opacity,.dsh-git-workbench-root .transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease, var(--default-transition-timing-function));transition-duration:var(--tw-duration, var(--default-transition-duration))}.dsh-git-workbench-root.duration-200,.dsh-git-workbench-root .duration-200{--tw-duration: .2s;transition-duration:.2s}.dsh-git-workbench-root.select-none,.dsh-git-workbench-root .select-none{-webkit-user-select:none;user-select:none}@media(hover:hover){.dsh-git-workbench-root:is(:where(.group):hover .group-hover\\:text-white),.dsh-git-workbench-root :is(:where(.group):hover .group-hover\\:text-white){color:var(--color-white)}.dsh-git-workbench-root:is(:where(.group):hover .group-hover\\:opacity-100),.dsh-git-workbench-root :is(:where(.group):hover .group-hover\\:opacity-100){opacity:100%}.dsh-git-workbench-root:is(:where(.group\\/hunk):hover .group-hover\\/hunk\\:opacity-100),.dsh-git-workbench-root :is(:where(.group\\/hunk):hover .group-hover\\/hunk\\:opacity-100){opacity:100%}}.dsh-git-workbench-root.placeholder\\:text-\\[\\#6F737A\\]::placeholder,.dsh-git-workbench-root .placeholder\\:text-\\[\\#6F737A\\]::placeholder{color:#6f737a}@media(hover:hover){.dsh-git-workbench-root.hover\\:border-\\[\\#4E5157\\]:hover,.dsh-git-workbench-root .hover\\:border-\\[\\#4E5157\\]:hover{border-color:#4e5157}.dsh-git-workbench-root.hover\\:bg-\\[\\#2B2D30\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2B2D30\\]:hover{background-color:#2b2d30}.dsh-git-workbench-root.hover\\:bg-\\[\\#2E436E\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2E436E\\]:hover{background-color:#2e436e}.dsh-git-workbench-root.hover\\:bg-\\[\\#2E436E\\]\\/50:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2E436E\\]\\/50:hover{background-color:color-mix(in oklab,#2E436E 50%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#2F3136\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#2F3136\\]:hover{background-color:#2f3136}.dsh-git-workbench-root.hover\\:bg-\\[\\#66ad6c\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#66ad6c\\]:hover{background-color:#66ad6c}.dsh-git-workbench-root.hover\\:bg-\\[\\#383B40\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#383B40\\]:hover{background-color:#383b40}.dsh-git-workbench-root.hover\\:bg-\\[\\#393B40\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#393B40\\]:hover{background-color:#393b40}.dsh-git-workbench-root.hover\\:bg-\\[\\#548AF7\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#548AF7\\]\\/30:hover{background-color:color-mix(in oklab,#548AF7 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#3574F0\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#3574F0\\]:hover{background-color:#3574f0}.dsh-git-workbench-root.hover\\:bg-\\[\\#3574F0\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#3574F0\\]\\/25:hover{background-color:color-mix(in oklab,#3574F0 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#4682FA\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#4682FA\\]:hover{background-color:#4682fa}.dsh-git-workbench-root.hover\\:bg-\\[\\#26282E\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#26282E\\]:hover{background-color:#26282e}.dsh-git-workbench-root.hover\\:bg-\\[\\#57965C\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#57965C\\]\\/30:hover{background-color:color-mix(in oklab,#57965C 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#323438\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#323438\\]:hover{background-color:#323438}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]:hover{background-color:#e0a545}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]\\/25:hover{background-color:color-mix(in oklab,#E0A545 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#E0A545\\]\\/30:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#E0A545\\]\\/30:hover{background-color:color-mix(in oklab,#E0A545 30%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#F75464\\]\\/20:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#F75464\\]\\/20:hover{background-color:color-mix(in oklab,#F75464 20%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#F75464\\]\\/25:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#F75464\\]\\/25:hover{background-color:color-mix(in oklab,#F75464 25%,transparent)}.dsh-git-workbench-root.hover\\:bg-\\[\\#ff6978\\]:hover,.dsh-git-workbench-root .hover\\:bg-\\[\\#ff6978\\]:hover{background-color:#ff6978}.dsh-git-workbench-root.hover\\:text-\\[\\#548AF7\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#548AF7\\]:hover{color:#548af7}.dsh-git-workbench-root.hover\\:text-\\[\\#DFE1E5\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#DFE1E5\\]:hover{color:#dfe1e5}.dsh-git-workbench-root.hover\\:text-\\[\\#E0A545\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#E0A545\\]:hover{color:#e0a545}.dsh-git-workbench-root.hover\\:text-\\[\\#F75464\\]:hover,.dsh-git-workbench-root .hover\\:text-\\[\\#F75464\\]:hover{color:#f75464}.dsh-git-workbench-root.hover\\:text-white:hover,.dsh-git-workbench-root .hover\\:text-white:hover{color:var(--color-white)}.dsh-git-workbench-root.hover\\:underline:hover,.dsh-git-workbench-root .hover\\:underline:hover{text-decoration-line:underline}}.dsh-git-workbench-root.focus\\:border-\\[\\#3574F0\\]:focus,.dsh-git-workbench-root .focus\\:border-\\[\\#3574F0\\]:focus{border-color:#3574f0}.dsh-git-workbench-root.focus\\:outline-none:focus,.dsh-git-workbench-root .focus\\:outline-none:focus{--tw-outline-style: none;outline-style:none}.dsh-git-workbench-root.disabled\\:cursor-not-allowed:disabled,.dsh-git-workbench-root .disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.dsh-git-workbench-root.disabled\\:opacity-30:disabled,.dsh-git-workbench-root .disabled\\:opacity-30:disabled{opacity:30%}.dsh-git-workbench-root.disabled\\:opacity-40:disabled,.dsh-git-workbench-root .disabled\\:opacity-40:disabled{opacity:40%}.dsh-git-workbench-root.disabled\\:opacity-45:disabled,.dsh-git-workbench-root .disabled\\:opacity-45:disabled{opacity:45%}.dsh-git-workbench-root.disabled\\:opacity-50:disabled,.dsh-git-workbench-root .disabled\\:opacity-50:disabled{opacity:50%}.dsh-git-workbench-root.disabled\\:opacity-60:disabled,.dsh-git-workbench-root .disabled\\:opacity-60:disabled{opacity:60%}@media(width>=40rem){.dsh-git-workbench-root.sm\\:inline,.dsh-git-workbench-root .sm\\:inline{display:inline}.dsh-git-workbench-root.sm\\:inline-flex,.dsh-git-workbench-root .sm\\:inline-flex{display:inline-flex}.dsh-git-workbench-root.sm\\:w-40,.dsh-git-workbench-root .sm\\:w-40{width:calc(var(--spacing) * 40)}.dsh-git-workbench-root.sm\\:w-48,.dsh-git-workbench-root .sm\\:w-48{width:calc(var(--spacing) * 48)}.dsh-git-workbench-root.sm\\:w-\\[310px\\],.dsh-git-workbench-root .sm\\:w-\\[310px\\]{width:310px}.dsh-git-workbench-root.sm\\:w-\\[320px\\],.dsh-git-workbench-root .sm\\:w-\\[320px\\]{width:320px}.dsh-git-workbench-root.sm\\:w-\\[380px\\],.dsh-git-workbench-root .sm\\:w-\\[380px\\]{width:380px}.dsh-git-workbench-root.sm\\:max-w-\\[200px\\],.dsh-git-workbench-root .sm\\:max-w-\\[200px\\]{max-width:200px}.dsh-git-workbench-root.sm\\:max-w-\\[220px\\],.dsh-git-workbench-root .sm\\:max-w-\\[220px\\]{max-width:220px}.dsh-git-workbench-root.sm\\:grid-cols-2,.dsh-git-workbench-root .sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.dsh-git-workbench-root.sm\\:flex-row,.dsh-git-workbench-root .sm\\:flex-row{flex-direction:row}.dsh-git-workbench-root.sm\\:gap-2,.dsh-git-workbench-root .sm\\:gap-2{gap:calc(var(--spacing) * 2)}.dsh-git-workbench-root.sm\\:gap-4,.dsh-git-workbench-root .sm\\:gap-4{gap:calc(var(--spacing) * 4)}.dsh-git-workbench-root.sm\\:p-4,.dsh-git-workbench-root .sm\\:p-4{padding:calc(var(--spacing) * 4)}.dsh-git-workbench-root.sm\\:p-5,.dsh-git-workbench-root .sm\\:p-5{padding:calc(var(--spacing) * 5)}.dsh-git-workbench-root.sm\\:px-3,.dsh-git-workbench-root .sm\\:px-3{padding-inline:calc(var(--spacing) * 3)}.dsh-git-workbench-root.sm\\:px-5,.dsh-git-workbench-root .sm\\:px-5{padding-inline:calc(var(--spacing) * 5)}.dsh-git-workbench-root.sm\\:px-6,.dsh-git-workbench-root .sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}}@media(width>=48rem){.dsh-git-workbench-root.md\\:block,.dsh-git-workbench-root .md\\:block{display:block}.dsh-git-workbench-root.md\\:inline,.dsh-git-workbench-root .md\\:inline{display:inline}.dsh-git-workbench-root.md\\:max-h-none,.dsh-git-workbench-root .md\\:max-h-none{max-height:none}.dsh-git-workbench-root.md\\:w-80,.dsh-git-workbench-root .md\\:w-80{width:calc(var(--spacing) * 80)}.dsh-git-workbench-root.md\\:flex-row,.dsh-git-workbench-root .md\\:flex-row{flex-direction:row}.dsh-git-workbench-root:where(.md\\:divide-x>:not(:last-child)),.dsh-git-workbench-root :where(.md\\:divide-x>:not(:last-child)){--tw-divide-x-reverse: 0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}.dsh-git-workbench-root:where(.md\\:divide-y-0>:not(:last-child)),.dsh-git-workbench-root :where(.md\\:divide-y-0>:not(:last-child)){--tw-divide-y-reverse: 0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(0px * var(--tw-divide-y-reverse));border-bottom-width:calc(0px * calc(1 - var(--tw-divide-y-reverse)))}}@media(width>=64rem){.dsh-git-workbench-root.lg\\:inline,.dsh-git-workbench-root .lg\\:inline{display:inline}.dsh-git-workbench-root.lg\\:w-60,.dsh-git-workbench-root .lg\\:w-60{width:calc(var(--spacing) * 60)}.dsh-git-workbench-root.lg\\:w-80,.dsh-git-workbench-root .lg\\:w-80{width:calc(var(--spacing) * 80)}.dsh-git-workbench-root.lg\\:w-96,.dsh-git-workbench-root .lg\\:w-96{width:calc(var(--spacing) * 96)}}.dsh-git-workbench-root{box-sizing:border-box;font-family:var(--font-sans);font-size:14px;background-color:#1e1f22;color:#dfe1e5;line-height:1.45;pointer-events:auto;-webkit-app-region:no-drag}.dsh-git-workbench-root :where(*,*:before,*:after){box-sizing:border-box;border-width:0;border-style:solid;border-color:#393b40}.dsh-git-workbench-root :where(h1,h2,h3,h4,h5,h6,p,ul,ol,pre,figure,blockquote,dl,dd){margin:0;padding:0}.dsh-git-workbench-root :where(h1,h2,h3,h4,h5,h6){font-size:inherit;font-weight:inherit}.dsh-git-workbench-root :where(ul,ol,menu){list-style:none}.dsh-git-workbench-root :where(svg,img,video,canvas){display:block;vertical-align:middle}.dsh-git-workbench-root :where(button,input,select,optgroup,textarea){font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;border-radius:0;background-color:transparent;-webkit-app-region:no-drag}.dsh-git-workbench-root :where(button,[type=button],[type=reset],[type=submit]){appearance:none;-webkit-appearance:none;background-image:none}.dsh-git-workbench-root :where(input[type=checkbox]){appearance:auto;-webkit-appearance:checkbox;width:14px;height:14px;min-width:14px;min-height:14px;flex-shrink:0;cursor:pointer;accent-color:#3574f0}.dsh-git-workbench-root ::-webkit-scrollbar{width:8px;height:8px}.dsh-git-workbench-root ::-webkit-scrollbar-track{background:transparent}.dsh-git-workbench-root ::-webkit-scrollbar-thumb{background:#3d4047;border-radius:4px}.dsh-git-workbench-root ::-webkit-scrollbar-thumb:hover{background:#4f535c}.dsh-git-workbench-root .tabular-nums{font-variant-numeric:tabular-nums}@property --tw-translate-x{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-translate-y{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-translate-z{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-space-y-reverse{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-divide-x-reverse{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-border-style{syntax: \"*\"; inherits: false; initial-value: solid;}@property --tw-divide-y-reverse{syntax: \"*\"; inherits: false; initial-value: 0;}@property --tw-leading{syntax: \"*\"; inherits: false;}@property --tw-font-weight{syntax: \"*\"; inherits: false;}@property --tw-tracking{syntax: \"*\"; inherits: false;}@property --tw-ordinal{syntax: \"*\"; inherits: false;}@property --tw-slashed-zero{syntax: \"*\"; inherits: false;}@property --tw-numeric-figure{syntax: \"*\"; inherits: false;}@property --tw-numeric-spacing{syntax: \"*\"; inherits: false;}@property --tw-numeric-fraction{syntax: \"*\"; inherits: false;}@property --tw-shadow{syntax: \"*\"; inherits: false; initial-value: 0 0 #0000;}@property --tw-shadow-color{syntax: \"*\"; inherits: false;}@property --tw-shadow-alpha{syntax: \"<percentage>\"; inherits: false; initial-value: 100%;}@property --tw-inset-shadow{syntax: \"*\"; inherits: false; initial-value: 0 0 #0000;}@property --tw-inset-shadow-color{syntax: \"*\"; inherits: false;}@property --tw-inset-shadow-alpha{syntax: \"<percentage>\"; inherits: false; initial-value: 100%;}@property --tw-ring-color{syntax: \"*\"; inherits: false;}@property --tw-ring-shadow{syntax: \"*\"; inherits: false; initial-value: 0 0 #0000;}@property --tw-inset-ring-color{syntax: \"*\"; inherits: false;}@property --tw-inset-ring-shadow{syntax: \"*\"; inherits: false; initial-value: 0 0 #0000;}@property --tw-ring-inset{syntax: \"*\"; inherits: false;}@property --tw-ring-offset-width{syntax: \"<length>\"; inherits: false; initial-value: 0px;}@property --tw-ring-offset-color{syntax: \"*\"; inherits: false; initial-value: #fff;}@property --tw-ring-offset-shadow{syntax: \"*\"; inherits: false; initial-value: 0 0 #0000;}@property --tw-blur{syntax: \"*\"; inherits: false;}@property --tw-brightness{syntax: \"*\"; inherits: false;}@property --tw-contrast{syntax: \"*\"; inherits: false;}@property --tw-grayscale{syntax: \"*\"; inherits: false;}@property --tw-hue-rotate{syntax: \"*\"; inherits: false;}@property --tw-invert{syntax: \"*\"; inherits: false;}@property --tw-opacity{syntax: \"*\"; inherits: false;}@property --tw-saturate{syntax: \"*\"; inherits: false;}@property --tw-sepia{syntax: \"*\"; inherits: false;}@property --tw-drop-shadow{syntax: \"*\"; inherits: false;}@property --tw-drop-shadow-color{syntax: \"*\"; inherits: false;}@property --tw-drop-shadow-alpha{syntax: \"<percentage>\"; inherits: false; initial-value: 100%;}@property --tw-drop-shadow-size{syntax: \"*\"; inherits: false;}@property --tw-duration{syntax: \"*\"; inherits: false;}@keyframes spin{to{transform:rotate(360deg)}}@supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))){.dsh-git-workbench-root *,.dsh-git-workbench-root,.dsh-git-workbench-root :before,.dsh-git-workbench-root:before,.dsh-git-workbench-root :after,.dsh-git-workbench-root:after,.dsh-git-workbench-root ::backdrop{--tw-translate-x: 0;--tw-translate-y: 0;--tw-translate-z: 0;--tw-space-y-reverse: 0;--tw-divide-x-reverse: 0;--tw-border-style: solid;--tw-divide-y-reverse: 0;--tw-leading: initial;--tw-font-weight: initial;--tw-tracking: initial;--tw-ordinal: initial;--tw-slashed-zero: initial;--tw-numeric-figure: initial;--tw-numeric-spacing: initial;--tw-numeric-fraction: initial;--tw-shadow: 0 0 #0000;--tw-shadow-color: initial;--tw-shadow-alpha: 100%;--tw-inset-shadow: 0 0 #0000;--tw-inset-shadow-color: initial;--tw-inset-shadow-alpha: 100%;--tw-ring-color: initial;--tw-ring-shadow: 0 0 #0000;--tw-inset-ring-color: initial;--tw-inset-ring-shadow: 0 0 #0000;--tw-ring-inset: initial;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-offset-shadow: 0 0 #0000;--tw-blur: initial;--tw-brightness: initial;--tw-contrast: initial;--tw-grayscale: initial;--tw-hue-rotate: initial;--tw-invert: initial;--tw-opacity: initial;--tw-saturate: initial;--tw-sepia: initial;--tw-drop-shadow: initial;--tw-drop-shadow-color: initial;--tw-drop-shadow-alpha: 100%;--tw-drop-shadow-size: initial;--tw-duration: initial}}\n" } } }) });
