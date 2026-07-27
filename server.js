const express = require('express');
const cors = require('cors');
const path = require('path');

const adminRoutes = require('./routes/admin');
const employeeRoutes = require('./routes/employee');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/admin', adminRoutes);
app.use('/api/employee', employeeRoutes);

app.get('/health', (req, res) => {
  res.json({
    ok: true,
    environment: process.env.VERCEL ? 'vercel' : 'local',
    databaseConfigured: Boolean(process.env.MONGODB_URI)
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  const message = process.env.NODE_ENV === 'production'
    ? 'Server error. Check Vercel Function Logs and environment variables.'
    : err.message;
  res.status(500).json({ error: message });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GPS Attendance server running on http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
    console.log(`Employee punch: http://localhost:${PORT}/employee.html`);
  });
}

module.exports = app;
