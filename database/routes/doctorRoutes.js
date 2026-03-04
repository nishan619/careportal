const express = require("express");
const router = express.Router();
const { addDoctor, getAllDoctors, deleteDoctor } = require("../controllers/doctorController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Patients and Admins can see the list
router.get("/all", getAllDoctors);

// Only Admins can add doctors
router.post("/add", protect, adminOnly, addDoctor);
router.delete("/:id", protect, adminOnly, deleteDoctor);

module.exports = router;