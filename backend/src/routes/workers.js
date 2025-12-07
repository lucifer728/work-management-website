import express from "express";
import multer from "multer";
import { addWorker, getWorkers, deleteWorker } from "../controllers/workersController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/", upload.single("profile_pic"), addWorker);
router.get("/", getWorkers);
router.delete("/:id", deleteWorker);

export default router;
