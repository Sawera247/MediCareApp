const EmergencyContact = require('../models/emergencyContactModel');

const getEmergencyContacts = async (req, res, next) => {
  try {
    const contacts = await EmergencyContact.find({ user: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({ contacts });
  } catch (error) {
    return next(error);
  }
};

const createEmergencyContact = async (req, res, next) => {
  try {
    const { name, relation, phone } = req.body;

    if (!name || !relation || !phone) {
      return res.status(400).json({ message: 'Name, relation, and phone are required.' });
    }

    const contact = await EmergencyContact.create({
      user: req.user._id,
      name: name.trim(),
      relation: relation.trim(),
      phone: phone.trim(),
    });

    return res.status(201).json({
      message: 'Emergency contact added successfully.',
      contact,
    });
  } catch (error) {
    return next(error);
  }
};

const updateEmergencyContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, relation, phone } = req.body;

    const contact = await EmergencyContact.findOne({ _id: id, user: req.user._id });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found.' });
    }

    if (name) {
      contact.name = name.trim();
    }

    if (relation) {
      contact.relation = relation.trim();
    }

    if (phone) {
      contact.phone = phone.trim();
    }

    await contact.save();

    return res.status(200).json({
      message: 'Emergency contact updated successfully.',
      contact,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteEmergencyContact = async (req, res, next) => {
  try {
    const { id } = req.params;

    const contact = await EmergencyContact.findOne({ _id: id, user: req.user._id });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found.' });
    }

    await contact.deleteOne();

    return res.status(200).json({ message: 'Emergency contact deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getEmergencyContacts,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact,
};
