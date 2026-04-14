const express = require('express');

const router = express.Router();

const verifyToken =  require('../../middleware/VerifyToken');

const uploadMiddleware = require('../../middleware/uploadmiddleware');

const { addCategory, editCategory, deleteCategory, getCategory, updateCategory ,categoriesStatus} = require("../../controllers/Admin/category.controller")


// console.log(verifyToken)

router.post("/addCategory", verifyToken, uploadMiddleware, addCategory );

router.post('/editCategory', verifyToken, uploadMiddleware ,editCategory);

router.post('/deleteCategory', verifyToken, deleteCategory);




router.post('/getCategory',verifyToken,getCategory)

router.post('/updateCategory',updateCategory)

router.post('/categoriesStatus',categoriesStatus)

module.exports = router;


