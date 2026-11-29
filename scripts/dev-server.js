'use strict';
// Local preview that behaves like Vercel: clean URLs, 404 page, and the /api functions.
// Safety: without RESEND_API_KEY / RECAPTCHA_SECRET_KEY the contact form is simulated (no email is sent),
// and reviews are written to a temporary file instead of the GitHub repository.
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

const root = path.join(__dirname, '..');
try { require('dotenv').config({ path: path.join(root, '.env') }); } catch (e) { /* optional */ }

if (!process.env.REVIEW_STORE_FILE) {
    const copy = path.join(os.tmpdir(), 'kavo-preview-reviews.json');
    fs.copyFileSync(path.join(root, 'data', 'reviews.json'), copy);
    process.env.REVIEW_STORE_FILE = copy;
}
const liveContact = Boolean(process.env.RESEND_API_KEY && process.env.RECAPTCHA_SECRET_KEY);
const { validateSubmission } = require(path.join(root, 'server', 'contact-email'));

const TYPES = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
    '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.ttf': 'font/ttf'
};
// Only what the site itself needs; keeps .env, source and reference folders private.
const PUBLIC = /^\/(css|js|public|data|apps)\/|^\/[a-z0-9-]+(\.html)?$|^\/(robots\.txt|sitemap\.xml)$|^\/$/i;

function reply(res, status, body, type = 'application/json; charset=utf-8') {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
}

async function api(name, req, res, url) {
    const chunks = [];
    let size = 0;
    for await (const c of req) { size += c.length; if (size > 100000) return reply(res, 413, '{"success":false}'); chunks.push(c); }
    let body = {};
    try { body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}; }
    catch (e) { return reply(res, 400, '{"success":false,"error":"Invalid JSON payload."}'); }

    const shim = {
        setHeader: (k, v) => res.setHeader(k, v),
        status(code) { res.statusCode = code; return this; },
        json(obj) { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); return this; }
    };

    if (name === 'contact' && !liveContact && req.method === 'POST') {
        const v = validateSubmission(body);
        if (!v.ok) return shim.status(v.status).json({ success: v.status === 200, error: v.message });
        console.log('[preview] contact form accepted (NOT emailed):', JSON.stringify(v.data, null, 2));
        return shim.status(200).json({ success: true, message: 'Preview mode: validated, no email sent.' });
    }
    req.body = body;
    req.query = Object.fromEntries(url.searchParams);
    return require(path.join(root, 'api', name))(req, shim);
}

function handle(req, res) {
    const url = new URL(req.url, 'http://localhost');
    let p;
    try { p = decodeURIComponent(url.pathname); } catch (e) { return reply(res, 400, 'Bad request', 'text/plain'); }

    const fn = p.match(/^\/api\/(contact|review)$/);
    if (fn) {
        return api(fn[1], req, res, url).catch((e) => { console.error(e); if (!res.writableEnded) reply(res, 500, '{"success":false,"error":"Server error."}'); });
    }
    const page = p.match(/^\/([a-z0-9-]+)\.html$/i);
    if (page) {
        res.writeHead(308, { Location: (page[1] === 'index' ? '/' : '/' + page[1]) + url.search });
        return res.end();
    }

    let file = path.normalize(path.join(root, p));
    const inside = file === root || file.startsWith(root + path.sep) || file === root + path.sep;
    if (!inside || !PUBLIC.test(p) || /(^|\/)\./.test(p)) file = null;
    if (file) {
        if (p === '/') file = path.join(root, 'index.html');
        else if (!path.extname(file) && fs.existsSync(file + '.html')) file += '.html';
        else if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    }
    let status = 200;
    if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) { file = path.join(root, '404.html'); status = 404; }

    const total = fs.statSync(file).size;
    const headers = { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    let start = 0, end = total - 1;
    if (range && status === 200 && (range[1] || range[2])) {
        start = range[1] ? Number(range[1]) : Math.max(0, total - Number(range[2]));
        end = range[1] && range[2] ? Math.min(Number(range[2]), total - 1) : total - 1;
        if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${total}` }); return res.end(); }
        status = 206;
        headers['Content-Range'] = `bytes ${start}-${end}/${total}`;
    }
    headers['Content-Length'] = end - start + 1;
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || total === 0) return res.end();
    fs.createReadStream(file, { start, end }).pipe(res);
}

const port = Number(process.env.PORT) || 5000;
http.createServer(handle).listen(port, '127.0.0.1', () => {
    console.log(`Kavo preview: http://localhost:${port}`);
    console.log(liveContact ? 'Contact form: LIVE (real emails will be sent).' : 'Contact form: simulated (no email is sent).');
    console.log('Reviews: stored in a temporary preview file, not in the repository.');
});
