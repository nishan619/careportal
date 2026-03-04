const Doctor = require("../models/Doctor");

// Admin: Add a new doctor
exports.addDoctor = async (req, res) => {
  try {
    const { name, specialty, availableTime } = req.body;
    const doctor = await Doctor.create({ name, specialty, availableTime });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Public/Patient: Get all doctors to show in the dropdown
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Doctor.destroy({ where: { id } });
    
    if (!deleted) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    
    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};