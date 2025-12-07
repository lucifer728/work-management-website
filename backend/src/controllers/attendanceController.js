import { db } from "../utils/db.js";

export const markAttendance = (req, res) => {
  const { worker_id, date, status } = req.body;

  if (!worker_id || !date) {
    return res.status(400).json({ message: "Missing fields" });
  }

  // If status is empty → delete record
  if (status === "") {
    const del = "DELETE FROM attendance WHERE worker_id=? AND date=?";

    db.query(del, [worker_id, date], (err) => {
      if (err) return res.status(500).json({ message: "Delete error" });
      return res.json({ message: "Attendance cleared" });
    });

    return;
  }

  const check = "SELECT * FROM attendance WHERE worker_id=? AND date=?";

  db.query(check, [worker_id, date], (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (rows.length > 0) {
      const update =
        "UPDATE attendance SET status=? WHERE worker_id=? AND date=?";
      db.query(update, [status, worker_id, date], (err2) => {
        if (err2) return res.status(500).json({ message: "Update error" });
        return res.json({ message: "Attendance updated" });
      });
    } else {
      const insert =
        "INSERT INTO attendance (worker_id, date, status) VALUES (?, ?, ?)";
      db.query(insert, [worker_id, date, status], (err3) => {
        if (err3) return res.status(500).json({ message: "Insert error" });
        return res.json({ message: "Attendance added" });
      });
    }
  });
};
