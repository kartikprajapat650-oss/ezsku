
// const Product = require("../model/product")

const Category = require('../../model/category')
//add category:-------

exports.addCategory = async (req, res) => {
  try {

    const { name ,category_image1 } = req.body;

    //  validation (FIX)
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Category name is required",
      });
    }

    // check duplicate
    const exists = await Category.findOne({ name });
    if (exists) {
      return res.status(400).json({
        status: false,
        message: "Category already exists",
      });
    }

    //  image handling (multer use karo)
    let category_image = "";
    if (req.file) {
      category_image = req.file.filename; // ya path
    }

    //  create category
    const category = new Category({
      name,
      category_image,
    });

    await category.save();

    return res.status(201).json({
      status: true,
      message: "Category added successfully",
      data: category,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
// console.log(name);







// Category Edit
exports.editCategory = async (req, res) => {
    try {

        const { name, id, category_image } = req.body

        const updateCategory = await Category.findByIdAndUpdate(id, { name, category_image })

        if (!updateCategory) {
            return res.status(400).json({ status: false, message: "Category Not Found" })
        }

        res.status(200).json({ status: true, message: "Category Updated Successfully" })
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error ", error: error })
    }
}



// delete category:-------------


exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.body;   // agar body se bhej rahe ho

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Category ID is required",
      });
    }

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({
        status: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "Category deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Error deleting category",
      error: error.message,
    });
  }
};




// get category list:------------

exports.getCategory = async (req, res) => {

  try {

    const category = await Category.find()

    res.status(200).json({ status: true, message: "Get Category", category })

  } catch (error) {

    res.status(500).json({ status: false, message: "Server error", error })

  }

}

// updatecategory:------------

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;          // URL se id lenge
    const { name } = req.body;  // body se updated data

    // findByIdAndUpdate use karein
    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { name },
      { new: true, runValidators: true }
    );

    if (updatedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating category",
      error: error.message,
    });
  }
};


const mongoose = require("mongoose");

exports.categoriesStatus = async (req, res) => {
  try {
    const { _id } = req.body;

    //  Check ID
    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "Category ID is required"
      });
    }

    //  Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID"
      });
    }

    // Convert to ObjectId (IMPORTANT)
    const category = await Category.findById(
      new mongoose.Types.ObjectId(_id)
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    //  Toggle Status (case safe)
    const newStatus =
      category.status === "Active" ? "Inactive" : "Active";

    category.status = newStatus;

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Status updated successfully",
      status: newStatus
    });

  } catch (error) {
    console.log("ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

