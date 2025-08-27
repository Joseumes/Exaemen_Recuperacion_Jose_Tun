import { Router } from 'express';
import {
  getmotocicletasHandler,
  createMotocicletaHandler
} from '../controllers/motocicleta.controller.js';

const router = Router();

router.get('/', getmotocicletasHandler);
router.post('/', createMotocicletaHandler);

export default router;