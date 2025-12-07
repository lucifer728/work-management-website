import express from "express";
import { db } from "../utils/db.js";
import { markAttendance } from "../controllers/attendanceController.js";

const router = express.Router();
router.post("/mark", markAttendance);
router.post("/mark", (req, res) => {
  const { worker_id, date, status } = req.body;

  const q = `
    INSERT INTO attendance (worker_id, date, status)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE status = VALUES(status)
  `;

  db.query(q, [worker_id, date, status], (err) => {
    if (err) return res.status(500).json({ message: "Attendance error" });

    res.status(200).json({ message: "Attendance updated!" });
  });
});

export default router;
