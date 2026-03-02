const User = require('../models/userModel');
const Record = require('../models/recordModel');

const uploadProfilePicture = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.profilePicture = fileUrl;
    await user.save();

    return res.status(200).json({
      message: 'Profile picture uploaded successfully',
      profilePicture: fileUrl,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        profilePicture: user.profilePicture,
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        profilePicture: user.profilePicture,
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

const updateUserProfile = async (req, res, next) => {
  try {
    const { name, email, bio, profilePicture } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail, _id: { $ne: req.user._id } });

    if (existingUser) {
      return res.status(409).json({ message: 'Email is already in use by another account.' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.name = name.trim();
    user.email = normalizedEmail;
    user.bio = bio !== undefined ? bio.trim() : user.bio;
    user.profilePicture = profilePicture !== undefined ? profilePicture.trim() : user.profilePicture;
    await user.save();

    return res.status(200).json({
      message: 'Profile updated successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        profilePicture: user.profilePicture,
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

const updateHealthStats = async (req, res, next) => {
  try {
    const { weight, height, bloodPressure, bloodSugar } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.weight = weight || user.weight;
    user.height = height || user.height;
    user.bloodPressure = bloodPressure || user.bloodPressure;
    user.bloodSugar = bloodSugar || user.bloodSugar;
    user.hasHealthData = true;

    await user.save();

    // Create medical records for these stats
    const recordsToCreate = [];
    if (weight) recordsToCreate.push({ user: user._id, title: 'Weight', description: `Weight: ${weight}` });
    if (height) recordsToCreate.push({ user: user._id, title: 'Height', description: `Height: ${height}` });
    if (bloodPressure) recordsToCreate.push({ user: user._id, title: 'Blood Pressure', description: `BP: ${bloodPressure}` });
    if (bloodSugar) recordsToCreate.push({ user: user._id, title: 'Blood Sugar', description: `Sugar: ${bloodSugar}` });

    if (recordsToCreate.length > 0) {
      await Record.insertMany(recordsToCreate);
    }

    return res.status(200).json({
      message: 'Health stats updated successfully.',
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

module.exports = {
  getUserProfile,
  updateUserProfile,
  updateHealthStats,
  uploadProfilePicture,
};
