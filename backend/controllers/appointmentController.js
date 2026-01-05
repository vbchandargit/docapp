import Appointment from "../models/Appointment.js";

export const createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment({
      user: req.user._id,
      doctor: req.body.doctor,
      date: req.body.date,
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id }).populate("doctor");
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
