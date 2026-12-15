import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function localArticleBackend() {
    return {
        name: 'local-article-backend',
        configureServer(server) {
            server.middlewares.use('/api/articles', (req, res, next) => {
                if (req.method !== 'POST') return next();

                let body = '';
                req.on('data', chunk => {
                    body += chunk;
                });
                req.on('end', () => {
                    try {
                        const newArticle = JSON.parse(body);
                        const filePath = path.resolve(process.cwd(), 'public/articles.json');
                        const existing = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

                        existing.unshift(newArticle);
                        fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8');

                        res.statusCode = 200;
                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify({ ok: true, articles: existing }));
                    } catch (err) {
                        res.statusCode = 500;
                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify({ ok: false, error: err.message }));
                    }
                });
            });
        }
    };
}

export default defineConfig({
    base: '/Crescendo/',
    plugins: [react(), localArticleBackend()],
    server: {
        watch: {
            ignored: ['**/.vs/**', '**/.git/**']
        }
    } 
});