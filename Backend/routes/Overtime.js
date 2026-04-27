import express from "express";
const router = express.Router();

import Overtime from "../models/Overtime.js";
import Employee from "../models/Employee.js"; // check name
import { Op } from "sequelize";

// 🔥 POST API
router.post("/", async (req, res) => {
  try {
    const { workerId, date, hours, reason } = req.body;

    // ✅ Required
    if (!workerId || !date || !hours || !reason) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // ✅ Hours validation
    if (hours < 1 || hours > 6) {
      return res.status(400).json({ msg: "Hours must be between 1 and 6" });
    }

    // ✅ Date validation
    const today = new Date();
    const inputDate = new Date(date);

    if (inputDate > today) {
      return res.status(400).json({ msg: "Future date not allowed" });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    if (inputDate < sevenDaysAgo) {
      return res.status(400).json({ msg: "Date older than 7 days not allowed" });
    }

    // ✅ Reason
    if (reason.length < 10) {
      return res.status(400).json({ msg: "Reason must be at least 10 characters" });
    }

    // ✅ Worker exists check
    const worker = await Employee.findByPk(workerId);
    if (!worker) {
      return res.status(400).json({ msg: "Worker not found" });
    }

    // ✅ Duplicate check
    const existing = await Overtime.findOne({
      where: { workerId, date },
    });

    if (existing) {
      return res.status(400).json({ msg: "Overtime already exists for this date" });
    }

    // ✅ Monthly 60 hours limit
    const startMonth = new Date(date);
    startMonth.setDate(1);

    const endMonth = new Date(date);
    endMonth.setMonth(endMonth.getMonth() + 1);
    endMonth.setDate(0);

    const total = await Overtime.sum("hours", {
      where: {
        workerId,
        date: {
          [Op.between]: [startMonth, endMonth],
        },
      },
    });

    if ((total || 0) + Number(hours) > 60) {
      return res.status(400).json({ msg: "Monthly overtime limit exceeded (60 hours)" });
    }

    // ✅ Save
    const newEntry = await Overtime.create({
      workerId,
      date,
      hours,
      reason,
    });

    res.status(201).json(newEntry);

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;