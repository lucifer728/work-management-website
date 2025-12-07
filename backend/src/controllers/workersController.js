import { db } from "../utils/db.js";
import fs from "fs";

// ➕ Add Worker with image
export const addWorker = (req, res) => {
  console.log("➡️ Worker Add Request:", req.body);
  console.log("➡️ Uploaded File:", req.file);

   const adminId = 1;

  const { name, phone, date_of_joining, worker_type, daily_salary } = req.body;
  const profile_pic = req.file ? `/uploads/${req.file.filename}` : null;

  const q = `
    INSERT INTO workers (name, phone, date_of_joining, worker_type, profile_pic, daily_salary, admin_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    q,
    [name, phone, date_of_joining, worker_type, profile_pic, daily_salary, adminId],
    (err, result) => {
      if (err) {
        console.error("❌ Error adding worker:", err.sqlMessage);
        return res.status(500).json({ message: "Error adding worker", error: err.sqlMessage });
      }

      res.status(200).json({ message: "Worker added successfully ✅" });
    }
  );
};

// 📋 Get All Workers
export const getWorkers = (req, res) => {
  const adminId = 1;

  const q = "SELECT * FROM workers WHERE admin_id = ? ORDER BY id DESC";

  db.query(q, [adminId], (err, data) => {
    if (err) {
      console.error("❌ Error fetching workers:", err);
      return res.status(500).json({ message: "Error fetching workers" });
    }
    res.status(200).json(data);
  });
};

// 🗑 Delete Worker
export const deleteWorker = (req, res) => {
  const { id } = req.params;
  const adminId = 1;

  const findQuery = "SELECT profile_pic FROM workers WHERE id = ? AND admin_id = ?";
  const deleteQuery = "DELETE FROM workers WHERE id = ? AND admin_id = ?";

  db.query(findQuery, [id, adminId], (err, data) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (data.length === 0)
      return res.status(404).json({ message: "Worker not found" });

    const profilePicPath = data[0].profile_pic
      ? `.${data[0].profile_pic}`
      : null;

    db.query(deleteQuery, [id, adminId], (err2) => {
      if (err2)
        return res.status(500).json({ message: "Error deleting worker" });

      if (profilePicPath && fs.existsSync(profilePicPath)) {
        fs.unlinkSync(profilePicPath);
      }

      res.status(200).json({ message: "Worker deleted successfully ✅" });
    });
  });
};
