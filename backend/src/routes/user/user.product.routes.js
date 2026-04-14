const express = require('express');
const router = express.Router();

const verifyToken = require('../../middleware/VerifyToken');


const {getProductList } = require('../../controllers/user/product.controller');



router.post('/getProductList',getProductList);


module.exports = router;