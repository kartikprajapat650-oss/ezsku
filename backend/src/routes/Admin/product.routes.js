const express = require('express');
const router = express.Router();

const verifyToken = require('../../middleware/VerifyToken');

const uploadMiddleware = require('../../middleware/uploadmiddleware');


const { addProduct, editProduct ,deleteProduct ,Productlist,productStatus} = require('../../controllers/Admin/product.controller');



router.post('/addProduct', addProduct);
router.post('/editProduct',verifyToken,uploadMiddleware  ,editProduct);
router.post('/deleteProduct', verifyToken,deleteProduct)
router.post('/Productlist',Productlist)  //productStatus
router.post("/productStatus", productStatus);

module.exports = router;