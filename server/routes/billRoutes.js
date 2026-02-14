
const express = require('express');
const router = express.Router();
const {
    getBills,
    getBillById,
    createBill,
    deleteBill,
    payBill,
    updateBill,
} = require('../controllers/billController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/')
    .get(protect, getBills)
    .post(protect, admin, createBill);
router.route('/:id')
    .get(protect, getBillById)
    .put(protect, admin, updateBill)
    .delete(protect, admin, deleteBill);
router.route('/:id/pay')
    .put(protect, payBill);

module.exports = router;
