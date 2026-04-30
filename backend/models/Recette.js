const mongoose = require('mongoose');

const recetteSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom de la recette est obligatoire'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'La description est obligatoire']
  },
  categorie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categorie',
    required: [true, 'La catégorie est obligatoire']
  },
  difficulte: {
    type: String,
    enum: ['Facile', 'Moyen', 'Difficile'],
    default: 'Facile'
  },
  tempsPreparation: {
    type: Number,
    required: [true, 'Le temps de préparation est obligatoire']
  },
  ingredients: {
    type: [String],
    required: [true, 'Les ingrédients sont obligatoires']
  },
  imageUrl: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Recette', recetteSchema);