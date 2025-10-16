const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// ✅ Correct: model name must be 'User', not 'Product'
const userModel = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = userModel;
