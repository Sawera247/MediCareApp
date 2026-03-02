const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    weight: { type: String, default: '' },
    height: { type: String, default: '' },
    bloodPressure: { type: String, default: '' },
    bloodSugar: { type: String, default: '' },
    hasHealthData: { type: Boolean, default: false },
    bio: { type: String, default: '' },
    profilePicture: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
