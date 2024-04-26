const mongoose = require('mongoose');

const targetSchema = new mongoose.Schema({
  user_id: String,
  starttime: String,
  endtime: String,
  description: String,
  imageData: String,
  migratedToMariaDB: { type: Boolean, default: false }, // Flag for migration status
});

const Target = mongoose.model('Target', targetSchema);

module.exports = Target;