const Job = require('../models/Job');
const Client = require('../models/Client');

// Helper — ensure client belongs to requesting user
const clientBelongsToUser = async (clientId, userId) => {
  const client = await Client.findOne({ _id: clientId, owner: userId });
  return !!client;
};

// GET /api/jobs  (supports ?status= and ?clientId=)
const getJobs = async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.status) filter.status = req.query.status;
    if (req.query.clientId) filter.client = req.query.clientId;

    const jobs = await Job.find(filter)
      .populate('client', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

// POST /api/jobs
const createJob = async (req, res, next) => {
  try {
    const { client: clientId } = req.body;
    if (!(await clientBelongsToUser(clientId, req.user._id))) {
      return res.status(400).json({ message: 'Client not found' });
    }
    const job = await Job.create({ ...req.body, owner: req.user._id });
    await job.populate('client', 'name email phone');
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

// GET /api/jobs/:id
const getJob = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, owner: req.user._id }).populate(
      'client',
      'name email phone address'
    );
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

// PUT /api/jobs/:id
const updateJob = async (req, res, next) => {
  try {
    // If changing client, verify new client belongs to user
    if (req.body.client && !(await clientBelongsToUser(req.body.client, req.user._id))) {
      return res.status(400).json({ message: 'Client not found' });
    }
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    ).populate('client', 'name email phone');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/jobs/:id
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job deleted' });
  } catch (err) {
    next(err);
  }
};

// GET /api/jobs/client/:clientId
const getJobsByClient = async (req, res, next) => {
  try {
    if (!(await clientBelongsToUser(req.params.clientId, req.user._id))) {
      return res.status(404).json({ message: 'Client not found' });
    }
    const jobs = await Job.find({ owner: req.user._id, client: req.params.clientId })
      .populate('client', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

module.exports = { getJobs, createJob, getJob, updateJob, deleteJob, getJobsByClient };
