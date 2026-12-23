require('dotenv').config(); // Memuat konfigurasi dari file .env
const express = require('express');
const path = require('path');

const app = express();

// Mengambil konfigurasi dari Environment Variables (Prinsip Config)
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const APP_NAME = process.env.APP_NAME || 'SaaS-Demo';

// Melayani file statis front-end dari folder public
app.use(express.static(path.join(__dirname, '../public')));

// Endpoint API
app.get('/api/info', (req, res) => {
  res.json({
    appName: APP_NAME,
    environment: NODE_ENV,
    status: 'Running',
    principles: ['Codebase', 'Dependencies', 'Development Configuration']
  });
});

app.listen(PORT, () => {
  console.log(`[${APP_NAME}] Berjalan di http://localhost:${PORT} (mode: ${NODE_ENV})`);
});