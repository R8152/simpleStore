import { Router } from "express";
import * as ordersController from '../controllers/ordersController.js';

const router = Router();

router.post('/', ordersController.createOrder)
router.get('/:id', ordersController.getOrderbyId)
router.get('/', ordersController.getOrder)
export default router