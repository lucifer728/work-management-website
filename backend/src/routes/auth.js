import express from "express";
import { registerAdmin, loginAdmin, getAdminProfile } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Register new admin
router.post("/register", registerAdmin);

// Login existing admin
router.post("/login", loginAdmin);

// Profile info (protected route)
router.get("/profile", verifyToken, getAdminProfile);

export default router;
