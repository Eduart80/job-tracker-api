const Client = require('../models/Client');

// GET /api/clients
const getClients = async (req, res, next) => {
  try {
    const clients = await Client.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(clients);
  } catch (err) {
    next(err);
  }
};

// POST /api/clients
const createClient = async (req, res, next) => {
  try {
    const client = await Client.create({ ...req.body, owner: req.user._id });
    res.status(201).json(client);
  } catch (err) {
    next(err);
  }
};

// GET /api/clients/:id
const getClient = async (req, res, next) => {
  try {
    const client = await Client.findOne({ _id: req.params.id, owner: req.user._id });
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json(client);
  } catch (err) {
    next(err);
  }
};

// PUT /api/clients/:id
const updateClient = async (req, res, next) => {
  try {
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json(client);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/clients/:id
const deleteClient = async (req, res, next) => {
  try {
    const client = await Client.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json({ message: 'Client deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getClients, createClient, getClient, updateClient, deleteClient };
