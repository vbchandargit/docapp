import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Doctor from "./models/Doctor.js";

dotenv.config();

const doctors = [
  {
    name: "Dr. John Doe",
    department: "Cardiology",
    pic: "https://randomuser.me/api/portraits/men/32.jpg",
    availability: true,
  },
  {
    name: "Dr. Sarah Smith",
    department: "Dermatology",
    pic: "https://randomuser.me/api/portraits/women/45.jpg",
    availability: true,
  },
  {
    name: "Dr. David Lee",
    department: "Neurology",
    pic: "https://randomuser.me/api/portraits/men/76.jpg",
    availability: false,
  },
  {
    name: "Dr. Priya Patel",
    department: "Pediatrics",
    pic: "https://randomuser.me/api/portraits/women/12.jpg",
    availability: true,
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Doctor.deleteMany(); // clears old doctors
    await Doctor.insertMany(doctors);
    console.log("✅ Doctors Data Imported!");
    process.exit();
  } catch (error) {
    console.error("❌ Error with data import", error);
    process.exit(1);
  }
};

importData();
