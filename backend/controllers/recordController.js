const Record = require('../models/recordModel');

// @desc    Get all user records
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res, next) => {
  try {
    const records = await Record.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 });

    return res.status(200).json({
      records,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Create new record
// @route   POST /api/records
// @access  Private
const createRecord = async (req, res, next) => {
  try {
    const { title, description, date, fileUrl } = req.body;

    const record = await Record.create({
      user: req.user._id,
      title,
      description,
      date: date || Date.now(),
      fileUrl,
    });

    return res.status(201).json({
      success: true,
      record,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update record
// @route   PUT /api/records/:id
// @access  Private
const updateRecord = async (req, res, next) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, user: req.user._id });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    const { title, description, date, fileUrl } = req.body;

    record.title = title || record.title;
    record.description = description || record.description;
    record.date = date || record.date;
    record.fileUrl = fileUrl || record.fileUrl;

    const updatedRecord = await record.save();

    return res.status(200).json({
      success: true,
      record: updatedRecord,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete record
// @route   DELETE /api/records/:id
// @access  Private
const deleteRecord = async (req, res, next) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, user: req.user._id });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    await record.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Record removed',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
};
