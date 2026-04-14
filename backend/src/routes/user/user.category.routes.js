const express = require('express');


const verifyToken =  require('../../middleware/VerifyToken');

const { getCategoryList} = require('../../controllers/user/category.controller')

const router = express.Router();


router.post('/getCategoryList', getCategoryList);




module.exports = router;



