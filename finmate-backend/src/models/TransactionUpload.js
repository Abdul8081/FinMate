const mongoose = require('mongoose');

const transactionUploadSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  fileName: {
    type: String,
    required: true
  },
  filePath: {
    type: String
  },
  fileSize: {
    type: Number
  },
  recordsCount: {
    type: Number,
    default: 0
  },
  processedCount: {
    type: Number,
    default: 0
  },
  failedCount: {
    type: Number,
    default: 0
  },
  uploadStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  uploadDate: {
    type: Date,
    default: Date.now
  },
  processedDate: {
    type: Date
  },
  errorLog: {
    type: String
  }
});

module.exports = mongoose.model('TransactionUpload', transactionUploadSchema);
