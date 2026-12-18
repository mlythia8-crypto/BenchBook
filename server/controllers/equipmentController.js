
const Equipment = require("../models/Equipment");

// GET ALL EQUIPMENT
const getEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: equipment.length,
      equipment,
    });
  } catch (error) {
    console.error("GET EQUIPMENT ERROR:", error.message);
    res.status(500).json({
      message: "Failed to fetch equipment",
    });
  }
};

// GET SINGLE EQUIPMENT
const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found",
      });
    }

    res.status(200).json(equipment);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch equipment",
    });
  }
};

// ADD EQUIPMENT
const addEquipment = async (req, res) => {
  try {
    const {
      name,
      equipmentCode,
      category,
      description,
      totalQuantity,
      maintenanceQuantity,
      location,
      condition,
    } = req.body;

    if (
      !name ||
      !equipmentCode ||
      !category ||
      !totalQuantity ||
      !location
    ) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    const equipment = await Equipment.create({
      name,
      equipmentCode,
      category,
      description,
      totalQuantity,
      maintenanceQuantity,
      location,
      condition,
    });

    res.status(201).json({
      message: "Equipment added successfully",
      equipment,
    });
  } catch (error) {
    console.error("ADD EQUIPMENT ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add equipment",
      error: error.message,
    });
  }
};

// UPDATE EQUIPMENT
const updateEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found",
      });
    }

    res.status(200).json({
      message: "Equipment updated successfully",
      equipment,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update equipment",
      error: error.message,
    });
  }
};

// DELETE EQUIPMENT
const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(req.params.id);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found",
      });
    }

    res.status(200).json({
      message: "Equipment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete equipment",
      error: error.message,
    });
  }
};

module.exports = {
  getEquipment,
  getEquipmentById,
  addEquipment,
  updateEquipment,
  deleteEquipment,
};
