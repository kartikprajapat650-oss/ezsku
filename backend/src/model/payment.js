const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    paymentType: {
        type: String,
        enum: ['one-time', 'subscription', 'emi', 'usage', 'upgrade'],
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: 'USD'
    },
    status: {
        type: String,
        enum: ['pending', 'success', 'failed', 'refunded'],
        default: 'pending'
    },
      chequeNumber: String,
      transactionId: String,

  }, 
    { timestamps: true });

 const Payment = mongoose.model('Payment', paymentSchema);



module.exports = Payment
