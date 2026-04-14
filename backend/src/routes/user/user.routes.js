
const express = require('express');

const {changePassword ,updateProfile , mobile, getAllUsers,changeStatus, getUserPanel} = require('../../controllers/user/User.controller');

const router = express.Router();

const verifyToken = require('../../middleware/VerifyToken');
const uploadMiddleware = require('../../middleware/uploadmiddleware');

router.post('/changePassword', changePassword);
router.post('/updateProfile' , verifyToken, uploadMiddleware, updateProfile );
router.post('/mobile', mobile );
router.post('/getAllUsers' , getAllUsers);
router.post('/changeStatus',changeStatus)
router.post('/panel', verifyToken, getUserPanel);

// console.log(verifyToken); 



module.exports = router;
