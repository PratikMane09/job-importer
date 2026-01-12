const mongoose = require('mongoose');

const importLogSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'processing',
  },
  totalFetched: {
    type: Number,
    default: 0,
  },
  totalImported: {
    type: Number,
    default: 0,
  },
  newJobs: {
    type: Number,
    default: 0,
  },
  updatedJobs: {
    type: Number,
    default: 0,
  },
  failedJobs: {
    type: Number,
    default: 0,
  },
  failureReasons: [{
    jobId: String,
    reason: String,
  }],
  processingTime: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('ImportLog', importLogSchema);
