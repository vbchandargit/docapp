import express from "express";
import { bookAppointment, getMyAppointments } from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, bookAppointment);
router.get("/myappointments", protect, getMyAppointments);

export default router;
