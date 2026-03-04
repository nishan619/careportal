const Appointment = require("../models/Appointment");
const User = require("../models/User");

// 1. Patient: Book an appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { doctorName, date, time, reason } = req.body;
    const appointment = await Appointment.create({
      doctorName, date, time, reason,
      userId: req.user.id,
      status: 'Pending' 
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Patient: Get ONLY their own appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Admin: Get ALL appointments
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [{ model: User, attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Shared: Update Status (FIXED SECURITY CHECK)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);
    
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // --- DEBUGGING LOGS: CHECK YOUR TERMINAL ---
    console.log("--- CANCEL REQUEST DEBUG ---");
    console.log("Logged in User ID:", req.user.id);
    console.log("Logged in User Role:", req.user.role);
    console.log("Appointment Owner ID:", appointment.userId);
    console.log("-----------------------------");

    const isOwner = String(appointment.userId) === String(req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ 
        message: `Forbidden: Owner is ${appointment.userId}, but you are ${req.user.id}` 
      });
    }

    await appointment.update({ status });
    res.status(200).json({ message: `Status updated to ${status}` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};