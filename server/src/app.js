const express = require('express');
const cors = require('cors');
const jobRoutes = require('./routes/jobRoutes');
const importRoutes = require('./routes/importRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/jobs', jobRoutes);
app.use('/api/import', importRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

module.exports = app;
