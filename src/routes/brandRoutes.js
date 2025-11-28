import express from "express";
import { BrandController } from "../controllers/brandController.js";
import { uploadSingle } from "../config/multerConfig.js";
const router = express.Router();

router.get("/", BrandController.getAll);
router.post("/", BrandController.create);
router.post("/upload", uploadSingle.single("image"), BrandController.createWithImage);
router.put("/:id", BrandController.update);
router.put("/:id/upload", uploadSingle.single("image"), BrandController.updateWithImage);
router.delete("/:id", BrandController.remove);

export default router;