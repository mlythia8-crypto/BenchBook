
const mongoose = require("mongoose");
const MaintenanceReport = require("../models/MaintenanceReport");
const MaintenanceLog = require("../models/MaintenanceLog");
const Equipment = require("../models/Equipment");

// CREATE MAINTENANCE REPORT
const createMaintenanceReport = async (req, res) => {
  try {
    const { equipment, issueTitle, description, priority } = req.body;

    if (!equipment || !issueTitle?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Please provide all required details",
      });
    }

    if (!mongoose.isValidObjectId(equipment)) {
      return res.status(400).json({
        message: "Invalid equipment ID",
      });
    }

    if (priority && !["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({
        message: "Invalid priority",
      });
    }

    const equipmentItem = await Equipment.findById(equipment);

    if (!equipmentItem) {
      return res.status(404).json({
        message: "Equipment not found",
      });
    }

    const report = await MaintenanceReport.create({
      equipment,
      reportedBy: req.user._id,
      issueTitle: issueTitle.trim(),
      description: description.trim(),
      priority: priority || "medium",
    });

    await MaintenanceLog.create({
      report: report._id,
      updatedBy: req.user._id,
      previousStatus: "none",
      newStatus: "reported",
      note: "Maintenance report created",
    });

    return res.status(201).json({
      message: "Maintenance report submitted successfully",
      report,
    });
  } catch (error) {
    console.error("CREATE MAINTENANCE ERROR:", error.message);

    return res.status(500).json({
      message: "Failed to submit maintenance report",
    });
  }
};


// GET MAINTENANCE REPORTS
const getMaintenanceReports = async (req, res) => {
  try {
    let reports;

    if (req.user.role === "admin") {
      reports = await MaintenanceReport.find()
        .populate("equipment", "name equipmentCode")
        .populate("reportedBy", "name email")
        .sort({ createdAt: -1 });
    } else {
      reports = await MaintenanceReport.find({
        reportedBy: req.user._id,
      })
        .populate("equipment", "name equipmentCode")
        .sort({ createdAt: -1 });
    }

    return res.status(200).json({
      count: reports.length,
      reports,
    });
  } catch (error) {
    console.error("GET MAINTENANCE ERROR:", error.message);

    return res.status(500).json({
      message: "Failed to fetch maintenance reports",
    });
  }
};


// UPDATE MAINTENANCE STATUS (ADMIN ONLY)
const updateMaintenanceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note, resolutionNote } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    if (!["reported", "in-progress", "resolved"].includes(status)) {
      return res.status(400).json({
        message: "Invalid maintenance status",
      });
    }

    const report = await MaintenanceReport.findById(id);

    if (!report) {
      return res.status(404).json({
        message: "Maintenance report not found",
      });
    }

    const previousStatus = report.status;

    if (previousStatus === status) {
      return res.status(400).json({
        message: "Report already has this status",
      });
    }

    report.status = status;

    if (status === "resolved") {
      report.resolutionNote =
        typeof resolutionNote === "string"
          ? resolutionNote.trim()
          : "";
    }

    await report.save();

    await MaintenanceLog.create({
      report: report._id,
      updatedBy: req.user._id,
      previousStatus,
      newStatus: status,
      note: typeof note === "string" ? note.trim() : "",
    });

    return res.status(200).json({
      message: "Maintenance status updated successfully",
      report,
    });
  } catch (error) {
    console.error("UPDATE MAINTENANCE ERROR:", error.message);

    return res.status(500).json({
      message: "Failed to update maintenance status",
    });
  }
};


// GET MAINTENANCE HISTORY
const getMaintenanceLogs = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    const report = await MaintenanceReport.findById(id);

    if (!report) {
      return res.status(404).json({
        message: "Maintenance report not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      report.reportedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const logs = await MaintenanceLog.find({ report: id })
      .populate("updatedBy", "name email")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      count: logs.length,
      logs,
    });
  } catch (error) {
    console.error("GET MAINTENANCE LOGS ERROR:", error.message);

    return res.status(500).json({
      message: "Failed to fetch maintenance history",
    });
  }
};


module.exports = {
  createMaintenanceReport,
  getMaintenanceReports,
  updateMaintenanceStatus,
  getMaintenanceLogs,
};
