import express from "express";
import { getAll, getById, create, update, deleteById, getCardsByTagId } from '../controllers/tag.controller.js';
import { validateTagCreation, validateTagUpdate } from '../middlewares/tag.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';
import { isAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get('/', getAll);
router.get('/:id', validateId, getById);
router.post('/', isAdmin, validateTagCreation, create);
router.patch('/:id', isAdmin, validateId, validateTagUpdate, update);
router.delete('/:id', isAdmin, validateId, deleteById);
router.get('/:id/cards', validateId, getCardsByTagId);

export default router;