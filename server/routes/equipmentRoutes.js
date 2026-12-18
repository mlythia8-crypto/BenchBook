
const express = require("express");
const router = express.Router();

const {
  getEquipment,
  getEquipmentById,
  addEquipment,
  updateEquipment,
  deleteEquipment,
} = require("../controllers/equipmentController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// View equipment (logged-in users)
router.get("/", protect, getEquipment);
router.get("/:id", protect, getEquipmentById);

// Admin-only equipment management
router.post("/", protect, adminOnly, addEquipment);
router.put("/:id", protect, adminOnly, updateEquipment);
router.delete("/:id", protect, adminOnly, deleteEquipment);

module.exports = router;
