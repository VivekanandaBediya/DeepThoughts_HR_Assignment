import express from "express";
const router = express.Router();

import models from "../models/index.js";
import { Op } from "sequelize";

const { Overtime, Employee } = models;

router.post("/", async (req, res) => {
  try {
    const { workerId, date, hours, reason } = req.body;

    if (!workerId || !date || !hours || !reason) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (hours < 1 || hours > 6) {
      return res.status(400).json({ msg: "Overtime must be between 1 and 6 hours" });
    }

    const today = new Date();
    const inputDate = new Date(date);

    if (inputDate > today) {
      return res.status(400).json({ msg: "Date cannot be in future" });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    if (inputDate < sevenDaysAgo) {
      return res.status(400).json({ msg: "Date cannot be older than 7 days" });
    }

    if (reason.length < 10) {
      return res.status(400).json({ msg: "Reason must be at least 10 characters" });
    }

    const worker = await Employee.findByPk(workerId);
    if (!worker) {
      return res.status(404).json({ msg: "Worker not found" });
    }

    const existing = await Overtime.findOne({
      where: { workerId, date },
    });

    if (existing) {
      return res.status(400).json({ msg: "Overtime already exists for this date" });
    }

    const startOfMonth = new Date(inputDate.getFullYear(), inputDate.getMonth(), 1);
    const endOfMonth = new Date(inputDate.getFullYear(), inputDate.getMonth() + 1, 0);

    const monthlyRecords = await Overtime.findAll({
      where: {
        workerId,
        date: {
          [Op.between]: [startOfMonth, endOfMonth],
        },
      },
    });

    const totalHours = monthlyRecords.reduce((sum, item) => sum + item.hours, 0);

    if (totalHours + hours > 60) {
      return res.status(400).json({
        msg: "Monthly overtime limit (60 hours) exceeded",
      });
    }

    const newEntry = await Overtime.create({
      workerId,
      date,
      hours,
      reason,
    });

    res.status(201).json(newEntry);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;