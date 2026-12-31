import express from "express";

import { handleLogin, handleSignup } from "../controllers/authController.js";
import { validateLogin, validateSignup } from "../middleware/validateUser.js";

const router = express.Router();

router.post("/sign-up", validateSignup, handleSignup);
router.post("/log-in", validateLogin, handleLogin);

export default router;
