const express = require('express');
const studentRouter = require('./routes/student');

const app = express();

app.use(express.json());

app.use('/students', studentRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
