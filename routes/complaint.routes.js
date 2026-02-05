import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
    getComplaints,
    createComplaint,
    resolveComplaint,
    deleteComplaint
} from "../controllers/complaint.controller.js";

const router = express.Router();

router.get("/", getComplaints);
router.post("/", createComplaint);

router.put("/:id/resolve", auth, resolveComplaint);
router.delete("/:id", auth, deleteComplaint);

export default router;