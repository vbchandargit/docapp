import express from "express";
import Appointment from "../models/Appointment.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Book appointment
router.post("/", protect, async (req, res) => {
  try {
    const { doctorId, date } = req.body;
    const appointment = new Appointment({
      doctor: doctorId,
      user: req.user._id, // from authMiddleware
      date,
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
