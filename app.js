
const express = require('express');
const app = express();
const fakeStoreRoute = require('./routes/fakestoreRoute');


app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoute'));
app.use('/api/fakestore', fakeStoreRoute);

module.exports = app;