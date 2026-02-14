
const express = require('express');
const router = express.Router();
const {
    getAdminStats,
    getAdminCharts,
} = require('../controllers/adminController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/stats').get(protect, admin, getAdminStats);
router.route('/charts').get(protect, admin, getAdminCharts);

module.exports = router;
