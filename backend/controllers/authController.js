const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/userModel');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      message: 'User registered successfully.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        weight: user.weight,
        height: user.height,
        bloodPressure: user.bloodPressure,
        bloodSugar: user.bloodSugar,
        hasHealthData: user.hasHealthData,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    console.log(`🔍 [AuthDebug] Login attempt for: ${email.toLowerCase().trim()}`);

    if (!user) {
      console.log('❌ [AuthDebug] User not found in database');
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    console.log(`✅ [AuthDebug] User found: ${user.email}`);
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log(`🤔 [AuthDebug] Password valid: ${isPasswordValid}`);

    if (!isPasswordValid) {
      console.log('❌ [AuthDebug] Password mismatch');
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        weight: user.weight,
        height: user.height,
        bloodPressure: user.bloodPressure,
        bloodSugar: user.bloodSugar,
        hasHealthData: user.hasHealthData,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email.' });
    }

    // In a real app, you'd send this via email.
    // For demo/sim purposes, we generate it here.
    const resetCode = Math.floor(1000 + Math.random() * 9000).toString();
    console.log(`🔑 [ResetDebug] Reset code for ${email}: ${resetCode}`);

    return res.status(200).json({
      message: 'If an account exists, you will receive a code.',
      code: resetCode, // Sending it back for easy testing in this specific user request
    });
  } catch (error) {
    return next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and new password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();

    return res.status(200).json({ message: 'Password updated successfully.' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
};
