const express = require('express');

const router = express.Router();

const verifyToken =  require('../../middleware/VerifyToken');

const uploadMiddleware = require('../../middleware/uploadmiddleware');

const {createOrder, getAllOrders, getMyOrders , deleteOrder ,orderStatus} = require ('../../controllers/Admin/order.controller')

// console.log(verifyToken)

router.post("/createOrder",createOrder );

router.post('/getAllOrders',getAllOrders);

router.post('/getMyOrders', getMyOrders);


router.post ('/deleteOrder',deleteOrder);

router.post('/orderStatus',orderStatus)

module.exports = router;


