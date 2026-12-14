import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const ASSET_MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Serves root /assets/* files in dev and returns an immediate 404 for
      // missing /assets/* requests so Vite does not run SPA transformIndexHtml
      // on every optional image probe during page load or pre-warming.
      {
        name: 'serve-root-assets-or-404',
        configureServer(server) {
          const publicAssetsDir = path.resolve(rootDir, 'public/assets');
          const rootAssetsDir = path.resolve(rootDir, 'assets');

          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url?.split('?')[0] ?? '';
            if (!rawUrl.startsWith('/assets/')) {
              return next();
            }

            let relPath: string;
            try {
              relPath = decodeURIComponent(rawUrl.slice('/assets/'.length));
            } catch {
              res.statusCode = 400;
              res.end('Bad Request');
              return;
            }

            if (!relPath || relPath.includes('\0')) {
              res.statusCode = 404;
              res.end('Not Found');
              return;
            }

            const publicCandidate = path.resolve(publicAssetsDir, relPath);
            if (
              publicCandidate.startsWith(publicAssetsDir + path.sep) &&
              fs.existsSync(publicCandidate) &&
              fs.statSync(publicCandidate).isFile()
            ) {
              return next();
            }

            const rootCandidate = path.resolve(rootAssetsDir, relPath);
            if (
              rootCandidate.startsWith(rootAssetsDir + path.sep) &&
              fs.existsSync(rootCandidate) &&
              fs.statSync(rootCandidate).isFile()
            ) {
              const ext = path.extname(rootCandidate).toLowerCase();
              res.setHeader(
                'Content-Type',
                ASSET_MIME_TYPES[ext] ?? 'application/octet-stream',
              );
              fs.createReadStream(rootCandidate).pipe(res);
              return;
            }

            res.statusCode = 404;
            res.end('Not Found');
          });
        },
      },
      // Copies src/assets and root assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." and "assets/..." resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distSrcAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distSrcAssets, {recursive: true, force: true});
          }
          const rootAssets = path.resolve(rootDir, 'assets');
          const distRootAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(rootAssets)) {
            fs.cpSync(rootAssets, distRootAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
