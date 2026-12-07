import { Router } from "express";

import * as usersController from '../controllers/usersController.js'

const router = Router()

router.post('/register', usersController)
router.post('/login', usersController)
export default router