import express from 'express'
import { getMeController, loginController, refreshTokenController, signupController } from '../controllers/auth.controller.js';
import { verifyUser } from '../middlewares/auth.middleware.js';
const router = express.Router()

router.post("/signup", signupController)
router.post("/login", loginController)
router.get("/getMe", verifyUser, getMeController)
router.post("/refresh", refreshTokenController)

export default router;