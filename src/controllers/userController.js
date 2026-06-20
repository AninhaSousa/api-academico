const { User } = require('../models/User');

// Nunca retornar senha em produção
const safeUser = (u) => ({ id: u.id, nome: u.nome, email: u.email });

const getAll  = async (req, res) => {
  const users = await User.findAll({ attributes: ['id','nome','email'] });
  res.json(users);
};
const getById = async (req, res) => {
  const user = await User.findByPk(req.params.id,
    { attributes: ['id','nome','email'] });
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
};
const update  = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  await user.update(req.body);
  res.json(safeUser(user));
};
const remove  = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  await user.destroy();
  res.status(204).end();
};

module.exports = { getAll, getById, update, remove };