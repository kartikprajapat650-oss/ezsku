const express = require('express');

const router = express.Router();



const {createPayment ,updatePaymentStatus ,getPaymentById} = require ('../../controllers/Admin/payment.controller')

router.post("/createPayment",createPayment );
router.post("/updatePaymentStatus",updatePaymentStatus );
router.post("/getPaymentById",getPaymentById );




module.exports = router;


