import db from '../database/db.js';

export const getUsers = (req, res) => {
  res.status(200).json(db.users);
};

export const getUser = (req, res) => {
  const user = db.users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.status(200).json(user);
};

export const addUser = (req, res) => {
  const { name, email } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ message: 'name and email are required' });
  }

  const id = Math.max(0, ...db.users.map((u) => u.id)) + 1;
  const user = { id, name, email };

  db.users.push(user);
  res.status(201).json(user);
};

export const updateUser = (req, res) => {
  const user = db.users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { name, email } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ message: 'name and email are required' });
  }

  Object.assign(user, { name, email });
  res.status(200).json(user);
};

export const deleteUser = (req, res) => {
  const index = db.users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });

  db.users.splice(index, 1);
  res.status(200).json({ message: 'User deleted' });
};