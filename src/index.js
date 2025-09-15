require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const polizasRouter = require('./routes/polizas.routes');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (_req, res) => res.json({ message: 'API OK' }));
app.use('/api/polizas', polizasRouter);

const { PORT = 3000, MONGODB_URI } = process.env;

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('✅ Conectado a MongoDB');
    app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Error de conexión a MongoDB:', err.message);
    process.exit(1);
  });
