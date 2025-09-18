import Appointment from "../models/Appointment.js";

export const bookAppointment = async (req, res) => {
  const { doctorId, date } = req.body;
  try {
    const appointment = await Appointment.create({
      user: req.user.id,
      doctor: doctorId,
      date,
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Error booking appointment" });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id })
      .populate("doctor", "name specialization");
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching appointments" });
  }
};
