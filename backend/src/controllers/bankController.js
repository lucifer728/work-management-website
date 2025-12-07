import { db } from "../utils/db.js";

// ADD new bank account
export const addBank = (req, res) => {
  const { worker_id, account_name, account_number, ifsc_code } = req.body;

  if (!worker_id || !account_name || !account_number || !ifsc_code) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const q = `
    INSERT INTO bank_details (worker_id, account_name, account_number, ifsc_code)
    VALUES (?, ?, ?, ?)
  `;

  db.query(q, [worker_id, account_name, account_number, ifsc_code], (err) => {
    if (err) return res.status(500).json({ message: "Bank add error" });
    res.status(200).json({ message: "Bank added successfully!" });
  });
};


// GET all bank accounts for worker
export const getBank = (req, res) => {
  const q = "SELECT * FROM bank_details WHERE worker_id = ?";

  db.query(q, [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ message: "Bank fetch error" });
    res.status(200).json(rows);
  });
};


// DELETE a bank account
export const deleteBank = (req, res) => {
  const q = "DELETE FROM bank_details WHERE id = ?";

  db.query(q, [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Delete fail" });
    res.status(200).json({ message: "Bank deleted!" });
  });
};
