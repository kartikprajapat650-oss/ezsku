

const User = require("../../model/user")
const bcrypt=require('bcryptjs')
const Product = require("../../model/product");
const Category = require("../../model/category");
const Order = require("../../model/order");
const Payment = require("../../model/payment");


// changePassword:------------------------


exports.changePassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    //  Validation
    if (!email || !oldPassword || !newPassword) {
      return res.status(400).json({
        status: false,
        message: "All fields are required"
      });
    }

    //  Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    // Check old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        status: false,
        message: "Current password is incorrect"
      });
    }

    // Prevent same password
    if (oldPassword === newPassword) {
      return res.status(400).json({
        status: false,
        message: "New password must be different from old password"
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    //  Update password
    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({
      status: true,
      message: "Password changed successfully"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Server error"
    });
  }
};


// Update Profile :----------

exports.updateProfile = async (req, res) => {
  try {
    const { id } = req.user;
    const { name, email, profile_image } = req.body;

    // Image URL generate
    let imageUrl = null;
    if (profile_image) {
      imageUrl = `${process.env.WEB_URL}/uploads/profile/${profile_image}`;
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        name,
        email,
        profile_image: profile_image
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};


// console.log("hello" );

//mobile:-----------------------

exports.mobile = async(req,res)=>{

 try{

  const { userId,mobile } =req.body;

  const Updateduser = await User.findByIdAndUpdate(userId,{mobile,newnumber});
  if(!Updateduser ==Updateduser){
    return res.status(404).json({ status:false,message:"user not found"})
  }

  res.status(200).json({status:true,message:"updated mobile number"})
 }
 catch(error){
  res.status(500).json({status:false,message:'server error'})
 }
}

/////////////////-----////

exports. getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      result: {
        userList: users
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//userStatus :------------------------------- 
exports.changeStatus = async (req, res) => {
  try {

    const { id, status } = req.body;

    await User.findByIdAndUpdate(id, { status });

    res.json({
      status: true,
      message: "Status Updated Successfully"
    });

  } catch (error) {
    res.json({
      status: false,
      message: "Error updating status"
    });
  }
};

// user panel / dashboard
exports.getUserPanel = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized access"
      });
    }

    const user = await User.findById(userId).select("-password -otp -__v");

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    const orderFilter = user.name ? { name: user.name } : null;

    const [
      totalProducts,
      totalCategories,
      myOrders,
      successfulPayments,
      paymentAggregation,
      recentPayments,
      recentProducts,
      recentCategories
    ] = await Promise.all([
      Product.countDocuments({}),
      Category.countDocuments({ status: "active" }),
      orderFilter ? Order.find(orderFilter).sort({ createdAt: -1 }).limit(5) : Promise.resolve([]),
      Payment.countDocuments({ userId: user._id, status: "success" }),
      Payment.aggregate([
        {
          $match: {
            userId: user._id,
            status: "success"
          }
        },
        {
          $group: {
            _id: null,
            totalSpent: { $sum: "$amount" }
          }
        }
      ]),
      Payment.find({ userId: user._id }).sort({ createdAt: -1 }).limit(5),
      Product.find({}).sort({ createdAt: -1 }).limit(6),
      Category.find({ status: "active" }).sort({ createdAt: -1 }).limit(6)
    ]);

    const totalSpent = paymentAggregation.length > 0 ? paymentAggregation[0].totalSpent : 0;
    const totalOrders = orderFilter ? await Order.countDocuments(orderFilter) : 0;

    return res.status(200).json({
      status: true,
      message: "User panel fetched successfully",
      data: {
        profile: user,
        stats: {
          totalProducts,
          totalCategories,
          totalOrders,
          successfulPayments,
          totalSpent
        },
        accessRights: [
          "View your dashboard and profile details",
          "Update your profile via POST /api/User/updateProfile",
          "Change your password via POST /api/User/changePassword",
          "Update mobile number via POST /api/User/mobile",
          "Browse active categories via POST /api/user/getCategoryList",
          "Browse available products via POST /api/user/getProductList",
          "See your recent orders",
          "See your recent payments"
        ],
        recentOrders: myOrders,
        recentPayments,
        latestProducts: recentProducts,
        latestCategories: recentCategories
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      message: "Server error"
    });
  }
};







