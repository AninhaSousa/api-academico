const MarcaRoupa = require('../models/MarcaRoupa');

const getAll = async (req, res) => {
  try {
    const marcas = await MarcaRoupa.find();
    res.json(marcas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const marca = await MarcaRoupa.findById(req.params.id);
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.json(marca);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const marca = await MarcaRoupa.create(req.body);
    res.status(201).json(marca);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const marca = await MarcaRoupa.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.json(marca);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const marca = await MarcaRoupa.findByIdAndDelete(req.params.id);
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
