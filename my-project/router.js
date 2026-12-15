import { Router } from "express";
import MaukapController from "./MaukapController.js";

const router = new Router();

router.get("/maukap", MaukapController.getMaukap);
router.post("/addMaukap", MaukapController.addMaukap);
router.patch("/maukap/:id", MaukapController.pathMaukap);
router.delete("/deleteMaukap/:id", MaukapController.deleteMaukap);

export default router;