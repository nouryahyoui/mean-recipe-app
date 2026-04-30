const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/categories', require('./routes/categorieRoutes'));
app.use('/api/recettes', require('./routes/recetteRoutes'));

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API Recettes Asiatiques fonctionne !' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});