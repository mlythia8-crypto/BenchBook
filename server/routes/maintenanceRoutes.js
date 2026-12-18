
const express = require("express");
const router = express.Router();

const {
  createMaintenanceReport,
  getMaintenanceReports,
  updateMaintenanceStatus,
  getMaintenanceLogs,
} = require("../controllers/maintenanceController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// Submit a maintenance report
router.post("/", protect, createMaintenanceReport);

// View maintenance reports
router.get("/", protect, getMaintenanceReports);

// Admin updates maintenance status
router.put("/:id/status", protect, adminOnly, updateMaintenanceStatus);

// View maintenance history
router.get("/:id/logs", protect, getMaintenanceLogs);

module.exports = router;
