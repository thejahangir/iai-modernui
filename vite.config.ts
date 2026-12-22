import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

/**
 * Empties the build output directory with retries and graceful handling for
 * transient Windows/OneDrive EPERM locks on directories like `dist/assets`.
 */
function safeEmptyDir(dir: string) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir)) {
    const entryPath = path.resolve(dir, entry);
    try {
      fs.rmSync(entryPath, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 150,
      });
    } catch {
      try {
        fs.chmodSync(entryPath, 0o777);
        fs.rmSync(entryPath, {
          recursive: true,
          force: true,
          maxRetries: 5,
          retryDelay: 150,
        });
      } catch {
        // If OneDrive still locks the directory handle, clean its contents recursively.
        if (fs.existsSync(entryPath) && fs.statSync(entryPath).isDirectory()) {
          safeEmptyDir(entryPath);
        }
      }
    }
  }
}

function safeCleanOutDir(): Plugin {
  let outDir = 'dist';
  let root = process.cwd();

  return {
    name: 'safe-clean-out-dir',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = config.build.outDir;
    },
    buildStart() {
      safeEmptyDir(path.resolve(root, outDir));
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: "/iai-modernui/",
    plugins: [react(), tailwindcss(), safeCleanOutDir()],
    build: {
      emptyOutDir: false,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
