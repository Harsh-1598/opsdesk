const { Schema, model } = require('mongoose');

const SEVERITIES = ['low', 'medium', 'high', 'critical'];
const STATUSES = ['open', 'investigating', 'resolved'];

const schema = new Schema({
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  severity: { type: String, enum: SEVERITIES, default: 'low' },
  status: { type: String, enum: STATUSES, default: 'open' },
  notes: [{ text: { type: String, required: true }, createdAt: { type: Date, default: Date.now } }],
}, { timestamps: true });

module.exports = model('Incident', schema);
module.exports.SEVERITIES = SEVERITIES;
module.exports.STATUSES = STATUSES;
