const Carro = require('../models/Carro');

const getAll   = async (req, res) => {
  const carros = await Carro.find();
  res.json(carros);
};
const getById  = async (req, res) => {
  const carro = await Carro.findById(req.params.id);
  if (!carro) return res.status(404).json({ error: 'Não encontrado' });
  res.json(carro);
};
const create   = async (req, res) => {
  const carro = await Carro.create(req.body);
  res.status(201).json(carro);
};
const update   = async (req, res) => {
  const carro = await Carro.findByIdAndUpdate(
    req.params.id, req.body, { new: true, runValidators: true }
  );
  if (!carro) return res.status(404).json({ error: 'Não encontrado' });
  res.json(carro);
};
const remove   = async (req, res) => {
  await Carro.findByIdAndDelete(req.params.id);
  res.status(204).end();
};

module.exports = { getAll, getById, create, update, remove };
