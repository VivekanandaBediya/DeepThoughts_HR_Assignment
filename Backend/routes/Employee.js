import express from "express";
const router = express.Router();

import Employee from "../models/employee.js";

// 🔥 GET all employees
router.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.findAll();
    res.json(employees);
  } catch (err) {
    console.log("ERROR 👉", err);   // 🔥 add this
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;