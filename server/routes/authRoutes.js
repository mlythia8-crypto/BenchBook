
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

router.post("/register", (req, res, next) => {
  console.log("REGISTER ROUTE REACHED");
  next();
}, authController.registerUser);

router.post("/login", authController.loginUser);

module.exports = router;
