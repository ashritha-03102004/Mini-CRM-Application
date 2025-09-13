// leadRoutes.js - Placeholder for Mini CRM Application
import express from "express";
import {
  createLead,
  getLeads,
  updateLead,
  deleteLead
} from "../controllers/leadController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router({ mergeParams: true });

router.use(authMiddleware);

router.post("/", createLead);
router.get("/", getLeads);
router.put("/:leadId", updateLead);
router.delete("/:leadId", deleteLead);

export default router;
