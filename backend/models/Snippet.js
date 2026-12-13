const mongoose = require('mongoose');
const snippetSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  language: { type: String, required: true, enum: ['JavaScript', 'Python', 'SQL', 'Bash', 'Other'], default: 'JavaScript' },
  code: { type: String, required: true },
  description: { type: String, default: '' },
  tags: { type: [String], default: [] },
  isFavorite: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('Snippet', snippetSchema);
