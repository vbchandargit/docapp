import express from "express";
import { getDoctors, addDoctor } from "../controllers/doctorController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getDoctors);
router.post("/", protect, addDoctor); // only logged-in users can add doctor

export default router;
