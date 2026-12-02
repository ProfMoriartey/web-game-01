import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { validateFighter, validateSheet } from './src/data/validate';

const DATA = fileURLToPath(new URL('./src/data', import.meta.url));

function send(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c: Buffer) => (data += c.toString()));
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

/**
 * Dev-server endpoints for the frame and hitbox editor (editor.html). Only exists while running
 * `npm run dev`; the production build has neither the editor nor these endpoints.
 */
function editorApi(): Plugin {
  return {
    name: 'editor-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        if (!url.pathname.startsWith('/__editor/')) return next();
        try {
          if (url.pathname === '/__editor/list') {
            const ids = readdirSync(join(DATA, 'fighters'))
              .filter((f) => f.endsWith('.json'))
              .map((f) => f.slice(0, -5));
            return send(res, 200, ids);
          }
          const id = url.searchParams.get('id') ?? '';
          if (!/^[a-z0-9_]+$/.test(id)) return send(res, 400, { error: 'bad fighter id' });
          const fighterFile = join(DATA, 'fighters', `${id}.json`);
          const sheetFile = join(DATA, 'sprites', `${id}.json`);
          if (url.pathname === '/__editor/load' && req.method === 'GET') {
            return send(res, 200, {
              fighter: JSON.parse(readFileSync(fighterFile, 'utf8')),
              sheet: JSON.parse(readFileSync(sheetFile, 'utf8')),
            });
          }
          if (url.pathname === '/__editor/save' && req.method === 'POST') {
            void readBody(req).then((raw) => {
              try {
                const body = JSON.parse(raw) as { fighter: unknown; sheet: unknown };
                const fighter = validateFighter(body.fighter, `${id}.json`);
                const sheet = validateSheet(body.sheet, `sprites/${id}.json`);
                if (fighter.id !== id) throw new Error('fighter id does not match the file');
                writeFileSync(fighterFile, `${JSON.stringify(fighter, null, 2)}\n`);
                writeFileSync(sheetFile, `${JSON.stringify(sheet, null, 2)}\n`);
                send(res, 200, { ok: true });
              } catch (e) {
                send(res, 400, { error: (e as Error).message });
              }
            });
            return;
          }
          send(res, 404, { error: 'unknown editor endpoint' });
        } catch (e) {
          send(res, 500, { error: (e as Error).message });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [editorApi()],
  server: { host: true },
  build: { target: 'es2022' },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
