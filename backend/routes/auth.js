import express from "express";

import { handleLogin, handleSignup } from "../controllers/authController.js";

const router = express.Router();

router.post("/sign-up", handleSignup);
router.post("/log-in", handleLogin);

export default router;
