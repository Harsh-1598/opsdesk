const mongoose = require('mongoose');
const { matchedData } = require('express-validator');
const Incident = require('../models/Incident');

// Every query includes owner, so users can only reach their own incidents
const mine = (req) => ({ _id: req.params.id, owner: req.userId });
const send = (res, doc) => (doc ? res.json(doc) : res.status(404).json({ message: 'Incident not found' }));
const body = (req) => matchedData(req, { locations: ['body'] });

exports.list = async (req, res) => {
  const filter = { owner: req.userId };
  if (req.query.status) filter.status = req.query.status;
  if (req.query.severity) filter.severity = req.query.severity;
  res.json(await Incident.find(filter).sort('-createdAt'));
};

exports.stats = async (req, res) => {
  const rows = await Incident.aggregate([
    { $match: { owner: new mongoose.Types.ObjectId(req.userId) } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const stats = { open: 0, investigating: 0, resolved: 0 };
  rows.forEach((r) => { stats[r._id] = r.count; });
  res.json(stats);
};

exports.create = async (req, res) =>
  res.status(201).json(await Incident.create({ ...body(req), owner: req.userId }));

exports.get = async (req, res) => send(res, await Incident.findOne(mine(req)));

exports.update = async (req, res) =>
  send(res, await Incident.findOneAndUpdate(mine(req), body(req), { returnDocument: 'after', runValidators: true }));

exports.addNote = async (req, res) =>
  send(res, await Incident.findOneAndUpdate(mine(req), { $push: { notes: body(req) } }, { returnDocument: 'after' }));

exports.remove = async (req, res) => send(res, await Incident.findOneAndDelete(mine(req)));
