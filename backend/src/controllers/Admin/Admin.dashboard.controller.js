const User = require("../../model/user");
const Product = require("../../model/product");
const Category = require("../../model/category");
const Order = require("../../model/order");

exports.getDashboardData = async (req, res) => {
  try {

    const [
      totalUsers,
      totalProducts,
      totalCategories,
      totalOrders,
      deliveredOrders,
      revenueData,
      latestUsers,
    ] = await Promise.all([

      User.countDocuments({}),
      Product.countDocuments({}),
      Category.countDocuments({}),
      Order.countDocuments({}),
      Order.countDocuments({ status: "Delivered" }),

      // Revenue Calculation
      Order.aggregate([
        { $match: { status: "Delivered" } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$totalAmount" },
          },
        },
      ]),

      // Latest 5 Users
      User.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email createdAt"),
    ]);

    const totalRevenue =
      revenueData && revenueData.length > 0
        ? revenueData[0].totalRevenue
        : 0;

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalCategories,
        totalOrders,
        deliveredOrders,
        totalRevenue,
        latestUsers,
      },
    });

  } catch (error) {
    console.error("Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};