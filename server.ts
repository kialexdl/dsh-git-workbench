import 'dotenv/config';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createGitWorkbenchHandler } from './server/router.ts';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  const handleGitWorkbench = createGitWorkbenchHandler();

  const apiMiddleware: express.RequestHandler = (req, res, next) => {
    void handleGitWorkbench(req, res)
      .then((handled) => {
        if (!handled) next();
      })
      .catch(next);
  };

  // Standalone API routes + DSH-prefixed parity routes
  app.use('/api/dsh-git-workbench', apiMiddleware);
  app.use('/api', apiMiddleware);

  // Vite / Static Frontend Serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '127.0.0.1', () => {
    console.log(`DSH Git Workbench server listening on http://127.0.0.1:${PORT}`);
  });
}

startServer();
