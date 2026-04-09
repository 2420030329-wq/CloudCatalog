const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// ─── In-memory database (replace with real DB in production) ────────────────
let apps = [
  {
    id: '1', name: 'DataSync Pro', version: '3.2.1',
    desc: 'High-performance data synchronization engine for multi-cloud environments.',
    category: 'Storage', status: 'active',
    tags: ['cloud', 'sync', 'enterprise'],
    deps: ['PostgreSQL', 'Redis'],
    usage: 92,
    changelog: [
      { v: '3.2.1', date: '2024-11-10', note: 'Performance boost, 40% faster sync' },
      { v: '3.1.0', date: '2024-09-01', note: 'Added multi-region support' }
    ],
    addedAt: Date.now() - 86400000 * 5
  },
  {
    id: '2', name: 'SecureVault', version: '2.0.4',
    desc: 'Zero-trust secrets management and encryption platform.',
    category: 'Security', status: 'active',
    tags: ['secrets', 'encryption', 'zero-trust'],
    deps: ['HashiCorp Vault', 'Kubernetes'],
    usage: 85,
    changelog: [
      { v: '2.0.4', date: '2024-10-22', note: 'CVE-2024-1234 patched' },
      { v: '2.0.0', date: '2024-08-15', note: 'Zero-trust architecture rewrite' }
    ],
    addedAt: Date.now() - 86400000 * 10
  },
  {
    id: '3', name: 'KubeFlow ML', version: '1.7.2',
    desc: 'End-to-end machine learning workflow orchestration on Kubernetes.',
    category: 'AI/ML', status: 'active',
    tags: ['ml', 'kubernetes', 'pipeline'],
    deps: ['Kubernetes', 'TensorFlow', 'PyTorch'],
    usage: 71,
    changelog: [{ v: '1.7.2', date: '2024-11-01', note: 'GPU scheduling improvements' }],
    addedAt: Date.now() - 86400000 * 15
  },
  {
    id: '4', name: 'NetMesh', version: '4.1.0',
    desc: 'Service mesh for intelligent traffic management and observability.',
    category: 'Networking', status: 'beta',
    tags: ['mesh', 'istio', 'observability'],
    deps: ['Istio', 'Envoy', 'Prometheus'],
    usage: 58,
    changelog: [{ v: '4.1.0', date: '2024-11-15', note: 'Beta release with eBPF support' }],
    addedAt: Date.now() - 86400000 * 2
  },
  {
    id: '5', name: 'LogStream', version: '5.3.0',
    desc: 'Real-time log aggregation and analysis pipeline at petabyte scale.',
    category: 'Monitoring', status: 'active',
    tags: ['logs', 'streaming', 'kafka'],
    deps: ['Apache Kafka', 'Elasticsearch'],
    usage: 88,
    changelog: [{ v: '5.3.0', date: '2024-10-30', note: 'Added AI anomaly detection' }],
    addedAt: Date.now() - 86400000 * 20
  },
  {
    id: '6', name: 'PipelineCI', version: '3.5.0',
    desc: 'GitOps-native CI/CD pipeline engine with drift detection.',
    category: 'DevOps', status: 'active',
    tags: ['ci/cd', 'gitops', 'devops'],
    deps: ['ArgoCD', 'GitHub Actions'],
    usage: 81,
    changelog: [{ v: '3.5.0', date: '2024-11-12', note: 'Drift detection GA release' }],
    addedAt: Date.now() - 86400000 * 6
  },
];

// ─── ROUTES ──────────────────────────────────────────────────────────────────

// GET all apps (with optional search/filter)
app.get('/api/apps', (req, res) => {
  let result = [...apps];
  const { search, category, status } = req.query;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q)) ||
      a.category.toLowerCase().includes(q)
    );
  }
  if (category && category !== 'All') result = result.filter(a => a.category === category);
  if (status) result = result.filter(a => a.status === status);
  res.json({ success: true, data: result, total: result.length });
});

// GET single app
app.get('/api/apps/:id', (req, res) => {
  const app = apps.find(a => a.id === req.params.id);
  if (!app) return res.status(404).json({ success: false, message: 'App not found' });
  res.json({ success: true, data: app });
});

// POST create app
app.post('/api/apps', (req, res) => {
  const { name, version, desc, category, status, tags, deps, usage, changelogNote } = req.body;
  if (!name || !version || !desc) {
    return res.status(400).json({ success: false, message: 'name, version, desc are required' });
  }
  const newApp = {
    id: uuidv4(), name, version, desc,
    category: category || 'Compute',
    status: status || 'active',
    tags: tags || [],
    deps: deps || [],
    usage: parseInt(usage) || 0,
    changelog: changelogNote ? [{ v: version, date: new Date().toISOString().slice(0, 10), note: changelogNote }] : [],
    addedAt: Date.now()
  };
  apps.push(newApp);
  res.status(201).json({ success: true, data: newApp });
});

// PUT update app
app.put('/api/apps/:id', (req, res) => {
  const idx = apps.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'App not found' });
  const existing = apps[idx];
  const { name, version, desc, category, status, tags, deps, usage, changelogNote } = req.body;
  if (version && version !== existing.version && changelogNote) {
    existing.changelog.unshift({ v: version, date: new Date().toISOString().slice(0, 10), note: changelogNote });
  }
  apps[idx] = {
    ...existing,
    name: name || existing.name,
    version: version || existing.version,
    desc: desc || existing.desc,
    category: category || existing.category,
    status: status || existing.status,
    tags: tags || existing.tags,
    deps: deps || existing.deps,
    usage: usage !== undefined ? parseInt(usage) : existing.usage,
  };
  res.json({ success: true, data: apps[idx] });
});

// DELETE app
app.delete('/api/apps/:id', (req, res) => {
  const idx = apps.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'App not found' });
  apps.splice(idx, 1);
  res.json({ success: true, message: 'Deleted successfully' });
});

// GET analytics
app.get('/api/analytics', (req, res) => {
  const total = apps.length;
  const active = apps.filter(a => a.status === 'active').length;
  const categories = {};
  apps.forEach(a => { categories[a.category] = (categories[a.category] || 0) + 1; });
  const avgUsage = total ? Math.round(apps.reduce((s, a) => s + a.usage, 0) / total) : 0;
  const topApps = [...apps].sort((a, b) => b.usage - a.usage).slice(0, 5);
  res.json({ success: true, data: { total, active, categories, avgUsage, topApps } });
});

// GET recommendations by role
app.get('/api/recommendations', (req, res) => {
  const ROLE_PREFS = {
    developer: ['Database', 'DevOps', 'AI/ML', 'Compute'],
    devops: ['DevOps', 'Monitoring', 'Networking', 'Compute'],
    analyst: ['Analytics', 'Database', 'AI/ML', 'Storage'],
    admin: ['Security', 'Monitoring', 'Networking', 'Storage'],
  };
  const role = req.query.role || 'developer';
  const prefs = ROLE_PREFS[role] || [];
  const recommended = apps
    .filter(a => prefs.includes(a.category) && a.status === 'active')
    .sort((a, b) => b.usage - a.usage)
    .slice(0, 6);
  const trending = [...apps].sort((a, b) => b.usage - a.usage).slice(0, 4);
  res.json({ success: true, data: { recommended, trending } });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`🚀 CloudCatalog API running on http://localhost:${PORT}`));
