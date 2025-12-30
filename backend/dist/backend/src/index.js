"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const multer_1 = __importDefault(require("multer"));
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const payment_1 = require("../../shared/utils/payment");
const dotenv_1 = __importDefault(require("dotenv"));
// Load .env for local development (copy backend/env.example -> .env)
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT || 8080);
// Environment validation & defaults for local testing
function validateEnv() {
    const warnings = [];
    if (!process.env.JWT_SECRET) {
        process.env.JWT_SECRET = 'dev-secret';
        warnings.push('JWT_SECRET not set — using default "dev-secret" for local testing');
    }
    if (!process.env.FRONTEND_URL) {
        process.env.FRONTEND_URL = 'http://localhost:3000';
        warnings.push('FRONTEND_URL not set — defaulting to http://localhost:3000');
    }
    const optionalKeys = ['PAYMENT_SECRET_KEY', 'WECHAT_PAY_KEY', 'ALIPAY_PUBLIC_KEY'];
    optionalKeys.forEach((k) => {
        if (!process.env[k]) {
            warnings.push(`${k} not set — some payment endpoints will use mocked behavior`);
        }
    });
    if (warnings.length > 0) {
        // eslint-disable-next-line no-console
        console.warn('Environment warnings:');
        warnings.forEach((w) => {
            // eslint-disable-next-line no-console
            console.warn(' -', w);
        });
    }
}
validateEnv();
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));
// Simple health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});
// Simple homepage
app.get('/', (_req, res) => {
    res.type('html').send(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Backend</title>
    <style>
      body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; padding: 2rem; }
      code { background:#f3f4f6; padding: 0.2rem 0.4rem; border-radius:4px; }
    </style>
  </head>
  <body>
    <h1>Backend API</h1>
    <p>服务运行中 — 可用接口：</p>
    <ul>
      <li><a href="/api/health"><code>/api/health</code></a></li>
      <li><a href="/api/products"><code>/api/products</code></a></li>
    </ul>
  </body>
</html>`);
});
// Example auth login (mock)
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin123') {
        const token = jsonwebtoken_1.default.sign({ sub: username, role: 'admin' }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '12h' });
        return res.json({ token, user: { id: '1', username: 'admin' } });
    }
    return res.status(401).json({ message: 'Invalid credentials' });
});
// Example products endpoint
app.get('/api/products', (_req, res) => {
    res.json([{ id: '1', name: '示例商品', price: 999 }]);
});
// Product detail
app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    res.json({ id, name: `示例商品 ${id}`, price: 999 });
});
// Simple orders endpoints
app.post('/api/orders', (req, res) => {
    const order = req.body;
    res.status(201).json({ id: 'order_1', ...order });
});
app.get('/api/orders', (_req, res) => {
    res.json([{ id: 'order_1', total: 1999 }]);
});
// Auth register & logout (mock)
app.post('/api/auth/register', (req, res) => {
    const { username } = req.body;
    res.status(201).json({ id: '2', username });
});
app.post('/api/auth/logout', (_req, res) => {
    res.json({ ok: true });
});
// User profile (mock)
app.get('/api/user/profile', (_req, res) => {
    res.json({ id: '1', username: 'admin', email: 'admin@example.com' });
});
// Error logging endpoint
app.post('/api/logs', (req, res) => {
    // eslint-disable-next-line no-console
    console.log('Client log:', req.body);
    res.status(201).json({ ok: true });
});
// File upload (using multer)
const upload = (0, multer_1.default)({ dest: 'uploads/' });
app.post('/api/upload', upload.single('file'), (req, res) => {
    const { file } = req;
    if (!file)
        return res.status(400).json({ message: 'No file uploaded' });
    const fileUrl = `/uploads/${file.filename}`;
    return res.json({ url: fileUrl });
});
// Payment notify: wechat
app.post('/api/payment/notify/wechat', async (req, res) => {
    try {
        const notifyData = req.body;
        const isValid = await (0, payment_1.verifyWechatSign)(notifyData, process.env.WECHAT_PAY_KEY);
        if (!isValid)
            return res.status(400).json({ code: 'FAIL', message: 'Invalid signature' });
        // eslint-disable-next-line no-console
        console.log('Wechat notify received:', notifyData);
        return res.status(200).json({ code: 'SUCCESS', message: 'OK' });
    }
    catch (err) {
        // eslint-disable-next-line no-console
        console.error('wechat notify error', err);
        return res.status(500).json({ code: 'FAIL', message: 'Internal server error' });
    }
});
// Payment notify: alipay
app.post('/api/payment/notify/alipay', async (req, res) => {
    try {
        const notifyData = req.body;
        const isValid = await (0, payment_1.verifyAlipaySign)(notifyData, process.env.ALIPAY_PUBLIC_KEY);
        if (!isValid)
            return res.status(400).send('fail');
        // eslint-disable-next-line no-console
        console.log('Alipay notify:', notifyData);
        return res.status(200).send('success');
    }
    catch (err) {
        // eslint-disable-next-line no-console
        console.error('alipay notify error', err);
        return res.status(500).send('fail');
    }
});
// Payment callback endpoint
app.post('/api/payment/callback', async (req, res) => {
    try {
        const body = req.body;
        const { sign, ...params } = body;
        const sorted = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
        const stringToSign = `${sorted}&key=${process.env.PAYMENT_SECRET_KEY || ''}`;
        const calculated = crypto_1.default.createHash('md5').update(stringToSign).digest('hex').toUpperCase();
        if (sign && calculated !== sign)
            return res.status(400).json({ message: 'Invalid signature' });
        // eslint-disable-next-line no-console
        console.log('Payment callback:', body);
        return res.status(200).json({ code: 'SUCCESS' });
    }
    catch (err) {
        // eslint-disable-next-line no-console
        console.error('payment callback error', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});
app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on http://localhost:${port}`);
});
