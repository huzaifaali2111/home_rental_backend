import express from "express"
import authController from '../controllers/auth.controller.js'
import authValidator from "../validators/auth.validator.js";

const router = express.Router();


router.post('/signup', 
    authValidator.validate(authValidator.signupSchema),
    authController.userSignup,
)







export default router;