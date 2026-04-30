const Recette = require('../models/Recette');

// GET toutes les recettes
exports.getAllRecettes = async (req, res) => {
  try {
    const recettes = await Recette.find().populate('categorie', 'nom');
    res.json(recettes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET une recette par id
exports.getRecetteById = async (req, res) => {
  try {
    const recette = await Recette.findById(req.params.id).populate('categorie', 'nom');
    if (!recette) {
      return res.status(404).json({ message: 'Recette non trouvée' });
    }
    res.json(recette);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST créer une recette
exports.createRecette = async (req, res) => {
  try {
    const recette = new Recette(req.body);
    const newRecette = await recette.save();
    res.status(201).json(newRecette);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT modifier une recette
exports.updateRecette = async (req, res) => {
  try {
    const recette = await Recette.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!recette) {
      return res.status(404).json({ message: 'Recette non trouvée' });
    }
    res.json(recette);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE supprimer une recette
exports.deleteRecette = async (req, res) => {
  try {
    const recette = await Recette.findByIdAndDelete(req.params.id);
    if (!recette) {
      return res.status(404).json({ message: 'Recette non trouvée' });
    }
    res.json({ message: 'Recette supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};