import express from 'express';
import { getAll, getById, create, update, deleteById } from '../controllers/list.controller.js';
import { validateListCreation, validateListUpdate } from '../middlewares/list.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';
import { isAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', getAll);
router.get('/:id', validateId, getById);
router.post('/', isAdmin, validateListCreation, create);
router.patch('/:id', isAdmin, validateId, validateListUpdate, update);
router.delete('/:id', isAdmin, validateId, deleteById);

export default router;