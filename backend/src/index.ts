import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { verifyWechatSign, verifyAlipaySign } from '../../shared';

const app = express();
const port = Number(process.env.PORT || 8080);

// Environment validation & defaults for local testing
function validateEnv() {
  const warnings: string[] = [];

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

app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  }),
);

// Simple auth verification middleware (expects Bearer JWT)
function verifyAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const auth = req.headers.authorization || req.headers.Authorization;
  if (!auth || Array.isArray(auth)) return res.status(401).json({ message: 'Missing Authorization header' });
  const match = String(auth).match(/^Bearer\s+(.+)$/i);
  if (!match) return res.status(401).json({ message: 'Invalid Authorization header format' });
  const token = match[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as Record<string, unknown>;
    // attach to request for handlers if needed
    (req as any).user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Simple health check
app.get('/api/health', (_req: express.Request, res: express.Response) => {
  res.json({ status: 'ok' });
});

// Simple homepage
app.get('/', (_req: express.Request, res: express.Response) => {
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
app.post('/api/auth/login', (req: express.Request, res: express.Response) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (username === 'admin' && password === 'admin123') {
    const token = jwt.sign({ sub: username, role: 'admin' }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '12h' });
    return res.json({ token, user: { id: '1', username: 'admin' } });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

// Example products endpoint
app.get('/api/products', (_req: express.Request, res: express.Response) => {
  res.json([{ id: '1', name: '示例商品', price: 999 }]);
});

// Product detail
app.get('/api/products/:id', (req: express.Request, res: express.Response) => {
  const { id } = req.params as { id: string };
  res.json({ id, name: `示例商品 ${id}`, price: 999 });
});

// Simple orders endpoints
app.post('/api/orders', (req: express.Request, res: express.Response) => {
  const order = req.body;
  res.status(201).json({ id: 'order_1', ...order });
});

app.get('/api/orders', (_req: express.Request, res: express.Response) => {
  res.json([{ id: 'order_1', total: 1999 }]);
});

// Patch order status (accept both /orders/:id/status and /api/orders/:id/status)
app.patch('/orders/:orderId/status', verifyAuth, (req: express.Request, res: express.Response) => {
  const { orderId } = req.params as { orderId: string };
  const { status } = req.body as { status?: string };
  if (!status) return res.status(400).json({ message: 'Missing status' });
  // Mock update: return updated order object
  return res.json({
    id: orderId,
    status,
  });
});

app.patch('/api/orders/:orderId/status', verifyAuth, (req: express.Request, res: express.Response) => {
  const { orderId } = req.params as { orderId: string };
  const { status } = req.body as { status?: string };
  if (!status) return res.status(400).json({ message: 'Missing status' });
  return res.json({
    id: orderId,
    status,
  });
});

// Auth register & logout (mock)
app.post('/api/auth/register', (req: express.Request, res: express.Response) => {
  const { username } = req.body as { username?: string };
  res.status(201).json({ id: '2', username });
});

app.post('/api/auth/logout', (_req: express.Request, res: express.Response) => {
  res.json({ ok: true });
});

// User profile (mock)
app.get('/api/user/profile', (_req: express.Request, res: express.Response) => {
  res.json({ id: '1', username: 'admin', email: 'admin@example.com' });
});

// Error logging endpoint
app.post('/api/logs', (req: express.Request, res: express.Response) => {
  // eslint-disable-next-line no-console
  console.log('Client log:', req.body);
  res.status(201).json({ ok: true });
});

// File upload (using multer)
const upload = multer({ dest: 'uploads/' });

type MulterRequest = express.Request & { file?: Express.Multer.File };

app.post('/api/upload', upload.single('file'), (req: MulterRequest, res: express.Response) => {
  const { file } = req;
  if (!file) return res.status(400).json({ message: 'No file uploaded' });
  const fileUrl = `/uploads/${file.filename}`;
  return res.json({ url: fileUrl });
});

// Payment notify: wechat
app.post('/api/payment/notify/wechat', async (req: express.Request, res: express.Response) => {
  try {
    const notifyData = req.body;
    const isValid = await verifyWechatSign(notifyData, process.env.WECHAT_PAY_KEY);
    if (!isValid) return res.status(400).json({ code: 'FAIL', message: 'Invalid signature' });

    // eslint-disable-next-line no-console
    console.log('Wechat notify received:', notifyData);
    return res.status(200).json({ code: 'SUCCESS', message: 'OK' });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('wechat notify error', err);
    return res.status(500).json({ code: 'FAIL', message: 'Internal server error' });
  }
});

// Payment notify: alipay
app.post('/api/payment/notify/alipay', async (req: express.Request, res: express.Response) => {
  try {
    const notifyData = req.body;
    const isValid = await verifyAlipaySign(notifyData, process.env.ALIPAY_PUBLIC_KEY);
    if (!isValid) return res.status(400).send('fail');

    // eslint-disable-next-line no-console
    console.log('Alipay notify:', notifyData);
    return res.status(200).send('success');
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('alipay notify error', err);
    return res.status(500).send('fail');
  }
});

// Payment callback endpoint
app.post('/api/payment/callback', async (req: express.Request, res: express.Response) => {
  try {
    const body = req.body as Record<string, string | undefined>;
    const { sign, ...params } = body;
    const sorted = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
    const stringToSign = `${sorted}&key=${process.env.PAYMENT_SECRET_KEY || ''}`;
    const calculated = crypto.createHash('md5').update(stringToSign).digest('hex').toUpperCase();
    if (sign && calculated !== sign) return res.status(400).json({ message: 'Invalid signature' });

    // eslint-disable-next-line no-console
    console.log('Payment callback:', body);
    return res.status(200).json({ code: 'SUCCESS' });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('payment callback error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// --- Compatibility endpoints for frontend (legacy paths) ---
// Create payment (frontend calls /payments)
app.post('/payments', (req: express.Request, res: express.Response) => {
  const { orderId, method } = req.body as { orderId?: string; method?: string };
  if (!orderId || !method) return res.status(400).json({ message: 'orderId and method are required' });
  const paymentNo = `pay_${Date.now()}`;
  // Mock payment URL (could redirect to frontend or external gateway)
  const paymentUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payments/redirect/${paymentNo}`;
  return res.json({ paymentUrl, paymentNo });
});

// Payment status (frontend calls /payments/:paymentNo/status)
app.get('/payments/:paymentNo/status', (req: express.Request, res: express.Response) => {
  const { paymentNo } = req.params as { paymentNo: string };
  // Mock status always pending (could be extended)
  return res.json({ status: 'pending', message: 'Mock status' });
});

// Protect api/payments endpoints with auth
app.post('/api/payments', verifyAuth, (req: express.Request, res: express.Response) => {
  const { orderId, method } = req.body as { orderId?: string; method?: string };
  if (!orderId || !method) return res.status(400).json({ message: 'orderId and method are required' });
  const paymentNo = `pay_${Date.now()}`;
  const paymentUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payments/redirect/${paymentNo}`;
  return res.json({ paymentUrl, paymentNo });
});

app.get('/api/payments/:paymentNo/status', verifyAuth, (req: express.Request, res: express.Response) => {
  const { paymentNo } = req.params as { paymentNo: string };
  return res.json({ status: 'pending', message: 'Mock status' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on http://localhost:${port}`);
  });
}

export default app;
