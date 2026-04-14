const express = require('express');

const ADMIN = require('../../controllers/Admin/Adminauth.controller');

 
const { Admin, Adminlogin , forgetPassword, verifyotp, resetPassword, adminProfile ,resetOtp}= require('../../controllers/Admin/Adminauth.controller')
const router = express.Router();



router.post('/Admin',Admin)

router.post('/login', Adminlogin)

router.post ('/forgetPassword', forgetPassword);

router.post('/verifyotp',verifyotp)

router.post('/resetPassword',resetPassword)

router.post('/resetOtp',resetOtp)

router.post('/adminProfile' ,adminProfile)



module.exports = router;

