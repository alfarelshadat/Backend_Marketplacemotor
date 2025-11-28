import express from "express";
import { MotorcycleController } from "../controllers/motorcycleController.js";
import { uploadSingle } from "../config/multerConfig.js";
const router = express.Router();

router.get("/", MotorcycleController.getAll);
router.post("/", MotorcycleController.create);
router.post("/upload", uploadSingle.single("image"), MotorcycleController.createWithImage);
router.put("/:id", MotorcycleController.update);
router.put("/:id/upload", uploadSingle.single("image"), MotorcycleController.updateWithImage);
router.delete("/:id", MotorcycleController.remove);
export default router;