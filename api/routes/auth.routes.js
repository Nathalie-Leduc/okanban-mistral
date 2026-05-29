import express from "express";
import { login, me, registerUser } from "../controllers/auth.controller.js";
import { authenticate, validateAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post('/register', validateAuth, registerUser);
router.post('/login', validateAuth, login);
router.get('/me', authenticate, me);

export default router;