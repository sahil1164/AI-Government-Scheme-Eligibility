import express from "express";
import checkEligibility from "../controllers/eligibilityController.js";

const router = express.Router();

router.post("/", checkEligibility);

export default router;
