
const User = require('../../model/user')

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');


function generatedOTP() {
  return Math.floor(Math.random() * 1000000);
}
  ``
const A= require("express")

exports.register = async (req, res) => {
  // try {
    const { name, email, mobile, Country_code, status, country, Verifyotp, password, confirmPassword } = req.body;

    const userEx = await User.findOne({ email });

    if (userEx) {
      res.status(400).json({ status: false, message: "Email already exist" })
    }

    const otp = generatedOTP();
    console.log(password);
    const hashedPassword = await bcrypt.hash(password,10)



    const user = new User({
      name,
      email,
      mobile,
      Country_code,
      country,
      status,
      otp,
      Verifyotp,
      password :hashedPassword,
      confirmPassword
    });

    await user.save();
    return res.status(201).json({ status: true, userId: user.id, message: 'User registered success', otp })
  // } catch (error) {
  //   res.status(500).json({ status: false, message: "Server Error" })
  // }
}


//verify_otp:----------

exports.verifyotp = async (req, res) => {
  try {
    const { otp, email } = req.body;

    const users = await User.findOne({ email });


    if (users.otp !== otp) return res.status(400).json({ message: "OTP  NOT Verify!!!" })

    users.verifyotp = 1;

    const token = jwt.sign({ users_id: users._id, }, process.env.JWT_SECRET,
      { expiresIn: '1h', });



    await users.save();
    res.status(200).json({ Status: 200, message: "OTP Verify!", token })
  }
  catch (error) {
    // console.log(error);
    res.status(500).json({ status: false, message: "server error", error })
  }
}

// resend_otp:-----------

exports.resend_Otp = async (req, res) => {
  try {
    const { email } = req.body

    const A = await User.findOne({ email })
    const NOtp = generatedOTP();
    A.otp = NOtp

    await A.save()

    res.status(200).json({ status: true, message: "Resend OTP!" })

  }
  catch (error) {
    console.log("Server Error");
  }
}


// login:--------------

exports.loginpassword = async (req, res) => {
  // try {
    const { email, password} = req.body
    
    const user = await User.findOne({ email })

    if (!user) {
      res.status(400).json({ status: false, message: "user not found" })
    }

    let pass = await bcrypt.compare(password , user.password)
    // console.log("pass " ,pass);

    if (!pass) {
      return res.status(400).json({
        status: false , message: "password error",
      })
    }
      const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "100h" }
    );
      return res.status(200).json({
      status: true,
      message: "User login successfully",
      token,
    });
    
  // } catch (error) {
  //   res.status(400).json({ status: false, message: "Server error " })
  // }
}

// forget password:--------




exports.forgetPassword = async (req, res) => {

  try {

    const { email } = req.body

    if (!email) {
      return res.status(400).json({ status: false, message: "Email require" })
    };

    const forpass = await User.findOne({ email });

    if (!forpass) {
      return res.status(400).json({ status: false, message: " users require" })
    }

    const isotp = generatedOTP();
    forpass.otp = isotp;

    await forpass.save()

    res.status(200).json({ status: true, message: "Otp is valid ", })

  } catch (error) {
    console.log(error);
  }
}


// reset password:-------------

exports.resetPassword = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  const hashedPassword = await bcrypt.hash(password, 10)

  user.password = hashedPassword;

  await user.save();
  res.status(200).json({ status: true, message: " reset Password successful " });
  
}

// edituser
exports.editUser = async (req, res) => {
  try {
    
    const { id  } = req.body;

    const user = await User.findById({ id });
    if (!user) {
      return res
        .status(404)
        .json({ status: false, message: "User not found" });
    }

    await user.save();

    res.status(200).json({
      status: true,
      message: "User updated successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Error  updating user",
      error: error.message
    });
  }
};

//delete User:------



exports.deleteUser = async (req, res) => {
  try {

    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "User ID is required",
      });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};


//getUser

exports.getUser = async (req, res) => {
  try {

    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({
        status: false,
        message: "User id is required"
      });
    }

    const user = await User.findById(_id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      status: true,
      user: user
    });

  } catch (error) {

    res.status(500).json({
      status: false,
      message: "Error fetching user",
      error: error.message
    });

  }
};