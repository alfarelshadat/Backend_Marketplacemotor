import express from "express";
import { ReviewController } from "../controllers/reviewController.js";
const router = express.Router();

router.get("/", ReviewController.getAll);
router.post("/", ReviewController.create);
router.put("/:id", ReviewController.update);
router.delete("/:id", ReviewController.remove);
export default router;