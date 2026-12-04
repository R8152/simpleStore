import { Router } from "express";

import * as productController from '../controllers/productsController.js'

const router = Router();

router.get('/', productController.getProducts)
router.get('/:id', productController.getProductById)
router.post('/', productController.createProduct)
router.patch('/:id', productController.updateProduct)
router.delete('/:id', productController.deleteProduct)

export default router