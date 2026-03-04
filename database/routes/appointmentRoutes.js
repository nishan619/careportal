const express = require("express");
const router = express.Router();
const { 
  bookAppointment, 
  getMyAppointments, 
  getAllAppointments, 
  updateStatus 
} = require("../controllers/appointmentController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// 1. Patient can book
router.post("/book", protect, bookAppointment);

// 2. Patient can see their own
router.get("/my-appointments", protect, getMyAppointments);

// 3. ONLY Admin can see ALL
router.get("/all", protect, adminOnly, getAllAppointments);

// 4. BOTH can update (Controller handles the security check)
// REMOVED 'adminOnly' from here:
router.put("/update/:id", protect, updateStatus);

module.exports = router;