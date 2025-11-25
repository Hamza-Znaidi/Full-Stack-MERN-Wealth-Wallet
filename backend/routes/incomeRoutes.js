const express = require('express');
const { addIncome, getAllIncomes,  deleteIncome,downloadIncomExcel } = require('../controllers/incomeController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/add', protect, addIncome);
router.get('/get', protect, getAllIncomes);
router.delete('/:id', protect, deleteIncome);
router.get('/downloadexcel', protect, downloadIncomExcel);
module.exports = router;