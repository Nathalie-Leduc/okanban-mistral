import express from "express";
import { askMistral, correctSpelling, translateText } from "../controllers/mistral.controller.js";
import { isAdmin } from "../middlewares/auth.middleware.js";


const router = express.Router();

//route POST /prompt - accessible à tous les utilisateurs authentifiés
router.post('/prompt', askMistral);

//route POST /spellcheck - accessiblle uniquement aux admin
router.post('/spellcheck', isAdmin, correctSpelling)

//route POST/translate - accessible uniquement aux admin
router.post('/translate', isAdmin, translateText)

export default router;