import express from "express";
import {
  addContractor,
  getAllContractors,
  getContractorById,
  updateContractor,
  deleteContractor
} from "../controllers/accountController.js";

const router = express.Router();

// ➕ Add new contractor
router.post("/add", addContractor);

// 📋 Get all contractors
router.get("/", getAllContractors);

// 🔍 Get contractor by ID
router.get("/:id", getContractorById);

// ✏️ Update contractor
router.put("/:id", updateContractor);

// ❌ Delete contractor
router.delete("/:id", deleteContractor);

export default router;
