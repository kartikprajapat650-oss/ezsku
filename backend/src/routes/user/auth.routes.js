const express = require('express');

const { register, verifyotp, resend_Otp, loginpassword,forgetPassword ,resetPassword , editUser ,deleteUser ,getUser } = require('../../controllers/user/auth.controller');

const router = express.Router();


router.post('/register', register);

router.post('/verifyotp', verifyotp);

router.post('/resendOtp', resend_Otp);

router.post('/loginpassword', loginpassword);

router.post ('/forgetPassword', forgetPassword);

router.post('/resetPassword', resetPassword);

router.post('/editUser', editUser);

router.post('/deleteUser',deleteUser)

router.post('/getUser',getUser)
module.exports = router;

