const Product = require("../../model/product");


//  Get Product List
exports.getProductList = async (req, res) => {
  try {
    const products = await Product.find().populate("categoryId");
    res.status(200).json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
