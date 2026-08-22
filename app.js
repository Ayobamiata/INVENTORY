
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const express = require('express');
const app = express();
const fakeStoreRoute = require('./routes/fakestoreRoute');


app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('Inventory API is running');
// });

app.use('/', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoute'));
app.use('/api/fakestore', fakeStoreRoute);

module.exports = app;