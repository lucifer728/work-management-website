import { db } from "../utils/db.js";

// ➕ Add Contractor
export const addContractor = (req, res) => {
  const { admin_id, name, company_name, phone } = req.body;
  if (!admin_id || !name)
    return res.status(400).json({ message: "Admin ID and name required" });

  const sql = "INSERT INTO contractors (admin_id, name, company_name, phone) VALUES (?, ?, ?, ?)";
  db.query(sql, [admin_id, name, company_name, phone], (err) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(201).json({ message: "Contractor added successfully ✅" });
  });
};

// 📋 Get All Contractors
export const getAllContractors = (req, res) => {
  const sql = "SELECT * FROM contractors ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(result);
  });
};

// 🔍 Get Contractor by ID
export const getContractorById = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM contractors WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (result.length === 0)
      return res.status(404).json({ message: "Contractor not found" });
    res.json(result[0]);
  });
};

// ✏️ Update Contractor
export const updateContractor = (req, res) => {
  const { id } = req.params;
  const { name, company_name, phone } = req.body;
  const sql = "UPDATE contractors SET name=?, company_name=?, phone=? WHERE id=?";
  db.query(sql, [name, company_name, phone, id], (err) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json({ message: "Contractor updated successfully ✅" });
  });
};

// ❌ Delete Contractor
export const deleteContractor = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM contractors WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json({ message: "Contractor deleted successfully ❌" });
  });
};
