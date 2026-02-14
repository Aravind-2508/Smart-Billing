
const asyncHandler = require('express-async-handler');
const Bill = require('../models/Bill.js');
const Payment = require('../models/Payment.js');

// @desc    Get all bills
// @route   GET /api/bills
// @access  Private/Admin
const getBills = asyncHandler(async (req, res) => {
    let query = {};

    // If not admin, only show own bills
    if (req.user.role !== 'admin') {
        query.user = req.user._id;
    }

    // Search and Filter
    if (req.query.keyword) {
        query.billType = { $regex: req.query.keyword, $options: 'i' };
    }

    if (req.query.status) {
        query.status = req.query.status;
    }

    let bills = Bill.find(query).populate('user', 'name email');

    // Sorting
    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        bills = bills.sort(sortBy);
    } else {
        bills = bills.sort('-createdAt');
    }

    const results = await bills;
    res.json(results);
});

// @desc    Get single bill
// @route   GET /api/bills/:id
// @access  Private
const getBillById = asyncHandler(async (req, res) => {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
        if (req.user.role !== 'admin' && bill.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to view this bill');
        }
        res.json(bill);
    } else {
        res.status(404);
        throw new Error('Bill not found');
    }
});

// @desc    Create a bill (Admin and User)
// @route   POST /api/bills
// @access  Private
const createBill = asyncHandler(async (req, res) => {
    const { user, billType, amount, dueDate } = req.body;

    const bill = new Bill({
        user: user || req.user._id, // Admin can select user, User creates for self
        billType,
        amount,
        dueDate,
        status: 'unpaid',
    });

    const createdBill = await bill.save();
    res.status(201).json(createdBill);
});

// @desc    Pay a bill
// @route   PUT /api/bills/:id/pay
// @access  Private
const payBill = asyncHandler(async (req, res) => {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
        if (req.user.role !== 'admin' && bill.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to pay this bill');
        }

        if (bill.status === 'paid') {
            res.status(400);
            throw new Error('Bill is already paid');
        }

        bill.status = 'paid';
        const updatedBill = await bill.save();

        // Create Payment Record
        const payment = new Payment({
            user: req.user._id,
            bill: bill._id,
            amount: bill.amount,
            transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        });

        await payment.save();

        res.json({ updatedBill, payment });
    } else {
        res.status(404);
        throw new Error('Bill not found');
    }
});

// @desc    Delete bill
// @route   DELETE /api/bills/:id
// @access  Private/Admin
const deleteBill = asyncHandler(async (req, res) => {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
        await bill.deleteOne();
        res.json({ message: 'Bill removed' });
    } else {
        res.status(404);
        throw new Error('Bill not found');
    }
});

// @desc    Update bill
// @route   PUT /api/bills/:id
// @access  Private/Admin
const updateBill = asyncHandler(async (req, res) => {
    const { billType, amount, dueDate, status } = req.body;
    const bill = await Bill.findById(req.params.id);

    if (bill) {
        bill.billType = billType || bill.billType;
        bill.amount = amount || bill.amount;
        bill.dueDate = dueDate || bill.dueDate;
        bill.status = status || bill.status;

        const updatedBill = await bill.save();
        res.json(updatedBill);
    } else {
        res.status(404);
        throw new Error('Bill not found');
    }
});

module.exports = {
    getBills,
    getBillById,
    createBill,
    updateBill,
    payBill,
    deleteBill,
};
