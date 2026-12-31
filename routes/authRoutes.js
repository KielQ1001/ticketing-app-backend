import express from 'express';
import { body } from 'express-validator';
import { demoLogin, loginController, passwordReset } from '../controllers/auth/authController.js';
import { reqAuthPassReset } from '../middleware/auth.js';

const router = express.Router();

const checkNewPassword = body('newPassword')
    .isLength({min: 6, max: 20})
    .isStrongPassword({ minLength: 6, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1, returnScore: false});

const checkEmail = body('email').isEmail().escape();
const checkPassword = body('password')
    .isLength({min: 6, max: 20})
    .isStrongPassword({ minLength: 6, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1, returnScore: false});
const profileValidationRules = [checkEmail, checkPassword];

const passwordResetValidationRules = [checkNewPassword];

// Login route 
router.post('/login', profileValidationRules, loginController);

router.post('/demo-login', demoLogin);

router.put('/password-reset', passwordResetValidationRules, reqAuthPassReset, passwordReset);

export {
    router
};