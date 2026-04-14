
const Payment = require ('../../model/payment')



// exports.createPayment = async (req, res) => {
//     const { userId, amount } = req.body;
//     try {
//         const payment = await Payment.create({
//             userId,
//             paymentType: 'one-time',
//             amount,
//             status: 'pending'
//         });
//         res.status(201).json(payment);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };


//  Create Payment
exports.createPayment = async (req, res) => {
  try {
    const {
      userId,
      paymentType,
      amount,
      currency,
      method,
      chequeNumber
    } = req.body;

    if (!userId || !paymentType || !amount) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    //  CASH PAYMENT
    if (method === "cash") {
      const payment = await Payment.create({
        userId,
        paymentType,
        amount,
        currency,
        status: "success"
      });

      return res.status(201).json(payment);
    }

    //  CHEQUE PAYMENT
    if (method === "cheque") {
      const payment = await Payment.create({
        userId,
        paymentType,
        amount,
        currency,
        chequeNumber,
        status: "pending"
      });

      return res.status(201).json(payment);
    }

    //  ONLINE / CREDIT CARD (Stripe)
    if (method === "online" || method === "credit_card") {

      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100,
        currency: currency || "usd"
      });

      const payment = await Payment.create({
        userId,
        paymentType,
        amount,
        currency,
        transactionId: paymentIntent.id,
        status: "pending"
      });

      return res.status(201).json({
        clientSecret: paymentIntent.client_secret,
        payment
      });
    }

    return res.status(400).json({ message: "Invalid payment method" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// Update Payment Status (Webhook ya manual update ke liye)
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const payment = await Payment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


//  Get Payment By ID
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate("userId");
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
