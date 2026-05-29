import express from "express";
import { getAll, getById, create, update, deleteById } from '../controllers/card.controller.js';
import { validateCardCreation, validateCardUpdate } from '../middlewares/card.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';
import { isAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get('/', getAll);
router.get('/:id', validateId, getById);
router.post('/', isAdmin, validateCardCreation, create);
router.patch('/:id', isAdmin, validateId, validateCardUpdate, update);
router.delete('/:id', isAdmin, validateId, deleteById);

export default router;
