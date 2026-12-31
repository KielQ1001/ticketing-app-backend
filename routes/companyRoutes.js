import express from 'express';
import { body } from 'express-validator';
import { companyRegistration } from '../controllers/registration/registrationController.js';

const router = express.Router();

const checkEmail = body('userData.email.value').isEmail().escape();
const checkPassword = body('userData.password.value')
    .isLength({min: 6, max: 20})
    .isStrongPassword({ minLength: 6, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1, returnScore: false});
const profileValidationRules = [checkEmail, checkPassword];

router.post('/new-company', profileValidationRules, companyRegistration);

export {
    router
}