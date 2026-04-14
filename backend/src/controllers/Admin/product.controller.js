const Product = require("../../model/product")
const Category = require("../../model/category")
// const product = require("../model/product")
// const category = require("../model/category")

// add product:------------------------------

exports.addProduct = async (req, res) => {
    // try {
 

    const { name, price } = req.body
    const categoryy = await Category.findOne({ name })

    if (categoryy) {
        return res.status(400).json({ status: false, message: "Category not found plese add category" })
    }

    const productUser = new Product({
        name,
        price,
    })

    await productUser.save()

    res.status(201).json({ status: true, message: "Product created successfull", UserId: productUser.id })
    // } catch (error) {
    //     res.status(500).json({ status: false, message: "Server error" })
    // }
}




// edit Product(change product name):-----------------

exports.editProduct = async (req, res) => {

    try {
        const { name, price, id, product_image } = req.body

        const url = `${process.env.WEB_URL}/${product_image}`
        const img = 'img src = "' + url + '"'

        const product = await Product.findByIdAndUpdate(id, { name, price, product_image }, { new: true })

        res.status(200).json({ status: true, message: "Product update successfull", product, productUrl: url })
    }
    catch (error) {
        res.status(500).json({ status: false, message: "Server error", error })
    }

}

//deleteProduct:------------------------------

exports.deleteProduct = async (req, res) => {

    try {
        const { id, categoryId, price, name } = req.body;

        const product1 = await product.findById(categoryId, { name, price, id }, { name: true });
        if (!product1) return res.json({ message: " product not found" });
        await product1.deleteOne();

        res.json({ message: "Producted deleted" });
    } catch (err) {
        res.json({ message: "Error deleting product" });
    }
};


//product list:--------------

exports.Productlist = async (req, res) => {

    try {

        const product = await Product.find()

        res.status(200).json({ status: true, message: "Get Product", product })

    } catch (error) {

        res.status(500).json({ status: false, message: "Server error", error })

    }

}

//  product Status :---------------------------


// PRODUCT STATUS
exports.productStatus = async (req, res) => {

  try {

    const { id } = req.body;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Product not found"
      });
    }

    // TOGGLE STATUS
    product.status =
      product.status === "active" ? "inactive" : "active";

    await product.save();

    res.status(200).json({
      status: true,
      message: "Product status updated",
      product
    });

  } catch (error) {

    res.status(500).json({
      status: false,
      message: error.message
    });

  }

};