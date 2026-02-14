
const asyncHandler = require('express-async-handler');
const User = require('../models/User.js');
const Bill = require('../models/Bill.js');
const Payment = require('../models/Payment.js');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalBills = await Bill.countDocuments();

    // Revenue Stats
    const totalRevenue = await Payment.aggregate([
        {
            $group: {
                _id: null,
                total: { $sum: "$amount" }
            }
        }
    ]);

    // Pending Amount
    const pendingBills = await Bill.aggregate([
        { $match: { status: 'unpaid' } },
        {
            $group: {
                _id: null,
                total: { $sum: "$amount" }
            }
        }
    ]);

    // Overdue Amount
    const overdueBills = await Bill.aggregate([
        { $match: { status: 'overdue' } },
        {
            $group: {
                _id: null,
                total: { $sum: "$amount" }
            }
        }
    ]);

    res.json({
        totalUsers,
        totalBills,
        totalRevenue: totalRevenue[0] ? totalRevenue[0].total : 0,
        pendingAmount: pendingBills[0] ? pendingBills[0].total : 0,
        overdueAmount: overdueBills[0] ? overdueBills[0].total : 0,
    });
});

// @desc    Get revenue charts data
// @route   GET /api/admin/charts
// @access  Private/Admin
const getAdminCharts = asyncHandler(async (req, res) => {
    // 1. Monthly Revenue (Bar Chart)
    const monthlyRevenue = await Payment.aggregate([
        {
            $group: {
                _id: { $month: "$paymentDate" },
                totalRequest: { $sum: "$amount" }
            }
        },
        { $sort: { "_id": 1 } }
    ]);

    // 2. Paid vs Unpaid (Pie Chart)
    const paidBillsCount = await Bill.countDocuments({ status: 'paid' });
    const unpaidBillsCount = await Bill.countDocuments({ status: 'unpaid' });
    const overdueBillsCount = await Bill.countDocuments({ status: 'overdue' });

    res.json({
        monthlyRevenue,
        billStatus: {
            paid: paidBillsCount,
            unpaid: unpaidBillsCount,
            overdue: overdueBillsCount,
        }
    });
});

module.exports = {
    getAdminStats,
    getAdminCharts,
};
