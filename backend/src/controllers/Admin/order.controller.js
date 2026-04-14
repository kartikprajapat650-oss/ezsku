const Order = require("../../model/order");
const jwt =require ('jsonwebtoken')

// ================= CREATE ORDER =================

exports.createOrder = async (req, res) => {
  try {
    const { name, product, price, quantity, address } = req.body;

    const order = await Order.create({
      name,
      product,
      price,
      quantity,
      address,
    });

    res.status(201).json({
      status: true,
      message: "Order Created Successfully",
      id: order._id,        //  extra id field
      order                 //  pura order object
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ================= GET ALL ORDERS =================

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      status: true,
      orders,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ================= GET USER ORDERS =================

exports.getMyOrders = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Name is required",
      });
    }

    const orders = await Order.find({ name });

    if (orders.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No orders found",
      });
    }

    res.status(200).json({
      status: true,
      totalOrders: orders.length,
      orders,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};



// ================= DELETE ORDER =================

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.body;   //  params ki jagah body use kar rahe hain

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Order ID is required",
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        status: false,
        message: "Order not found",
      });
    }

    await Order.findByIdAndDelete(id);

    res.status(200).json({
      status: true,
      message: "Order deleted successfully",
      deletedOrderId: id
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


exports.orderStatus = async (req, res) => {
  try {
    const order = await Category.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: "order not found" });
    }

    user.status = order.status === "Active" ? "Inactive" : "Active";
    await order.save();

    res.status(200).json({
      success: true,
      message: "Status Updated",
      status: order.status,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

