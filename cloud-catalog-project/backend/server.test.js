const request = require('supertest');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Rebuild minimal app for testing
const app = express();
app.use(cors());
app.use(bodyParser.json());

let apps = [
  { id: 'test-1', name: 'TestApp', version: '1.0.0', desc: 'A test app', category: 'Compute', status: 'active', tags: ['test'], deps: [], usage: 50, changelog: [], addedAt: Date.now() }
];

app.get('/api/apps', (req, res) => res.json({ success: true, data: apps, total: apps.length }));
app.get('/api/apps/:id', (req, res) => {
  const a = apps.find(x => x.id === req.params.id);
  return a ? res.json({ success: true, data: a }) : res.status(404).json({ success: false });
});
app.post('/api/apps', (req, res) => {
  const { name, version, desc } = req.body;
  if (!name || !version || !desc) return res.status(400).json({ success: false });
  const newApp = { id: 'new-1', ...req.body, addedAt: Date.now() };
  apps.push(newApp);
  res.status(201).json({ success: true, data: newApp });
});
app.put('/api/apps/:id', (req, res) => {
  const idx = apps.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false });
  apps[idx] = { ...apps[idx], ...req.body };
  res.json({ success: true, data: apps[idx] });
});
app.delete('/api/apps/:id', (req, res) => {
  const idx = apps.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false });
  apps.splice(idx, 1);
  res.json({ success: true });
});
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

// ─── TESTS ───────────────────────────────────────────────────────────────────

describe('CloudCatalog API', () => {
  test('GET /api/health returns OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('GET /api/apps returns list', async () => {
    const res = await request(app).get('/api/apps');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('GET /api/apps/:id returns single app', async () => {
    const res = await request(app).get('/api/apps/test-1');
    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe('TestApp');
  });

  test('GET /api/apps/:id returns 404 for missing', async () => {
    const res = await request(app).get('/api/apps/nonexistent');
    expect(res.statusCode).toBe(404);
  });

  test('POST /api/apps creates new app', async () => {
    const res = await request(app).post('/api/apps').send({
      name: 'NewApp', version: '1.0.0', desc: 'A new app', category: 'Storage', status: 'active', tags: [], deps: [], usage: 30
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.name).toBe('NewApp');
  });

  test('POST /api/apps returns 400 if fields missing', async () => {
    const res = await request(app).post('/api/apps').send({ name: 'Incomplete' });
    expect(res.statusCode).toBe(400);
  });

  test('PUT /api/apps/:id updates app', async () => {
    const res = await request(app).put('/api/apps/test-1').send({ usage: 99 });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.usage).toBe(99);
  });

  test('DELETE /api/apps/:id removes app', async () => {
    const res = await request(app).delete('/api/apps/test-1');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
