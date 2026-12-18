import express from "express"
import authController from '../controllers/auth.controller.js'
import authValidator from "../validators/auth.validator.js";

const router = express.Router();


router.post('/signup', 
    authValidator.validate(authValidator.signupSchema),
    authController.userSignup,
)
router.post('/login',
//      ()=>{
//     console.log("wellcome")
// }
    authValidator.validate(authValidator.loginSchema),
    authController.userLogin,
)







export default router;