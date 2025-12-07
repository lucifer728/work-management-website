import express from "express";
import { addBank, getBank, deleteBank } from "../controllers/bankController.js";

const router = express.Router();

// Add new bank account
router.post("/add", addBank);

// Get all bank accounts of a worker
router.get("/:id", getBank);

// Delete bank account
router.delete("/delete/:id", deleteBank);

export default router;
