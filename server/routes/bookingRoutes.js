
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  approveBooking,
  rejectBooking,
} = require("../controllers/bookingController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// Student and admin booking routes
router.post("/", protect, createBooking);
router.get("/", protect, getBookings);

// Admin-only booking management
router.put("/:id/approve", protect, adminOnly, approveBooking);
router.put("/:id/reject", protect, adminOnly, rejectBooking);

module.exports = router;
