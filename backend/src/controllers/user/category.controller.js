// getcategoryList,getProduct list 

const Category = require("../../model/category");

// Get Category List
exports.getCategoryList = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

