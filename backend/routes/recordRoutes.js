const express = require('express');

const {
    getRecords,
    createRecord,
    updateRecord,
    deleteRecord,
} = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getRecords);
router.post('/', protect, createRecord);
router.put('/:id', protect, updateRecord);
router.delete('/:id', protect, deleteRecord);

module.exports = router;
