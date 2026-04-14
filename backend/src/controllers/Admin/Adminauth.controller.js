const Admin = require("../../model/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendEmail } = require("../../config/email.config");


// ================= ADMIN CREATE =================

exports.Admin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email & password required",
      });
    }

    const existAdmin = await Admin.findOne({ email });

    if (existAdmin) {
      return res.status(400).json({
        status: false,
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Admin.create({
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      status: true,
      message: "Admin created successfully",
    });
  } catch (err) {
    res.status(500).json({
      status: false,
      message: err.message,
    });
  }
};



// ================= ADMIN LOGIN =================

exports.Adminlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password required",
      });
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        status: false,
        message: "Admin not found",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        status: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      status: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};



// ================= FORGOT PASSWORD (SEND OTP) =================

exports.forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email required",
      });
    }

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Admin not found",
      });
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = newOtp;
    user.verifyotp = 0;

    await user.save();

    await sendEmail(email, "OTP For Password Reset", `Your OTP is ${newOtp}`);

    res.status(200).json({
      status: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};



// ================= VERIFY OTP =================

exports.verifyotp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Admin not found",
      });
    }

    if (user.otp != otp) {
      return res.status(400).json({
        status: false,
        message: "Invalid OTP",
      });
    }

    user.verifyotp = 1;

    await user.save();

    res.status(200).json({
      status: true,
      message: "OTP Verified",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};



// ================= RESEND OTP =================

exports.resetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Admin not found",
      });
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = newOtp;
    user.verifyotp = 0;

    await user.save();

    await sendEmail(
      email,
      "New OTP For Password Reset",
      `Your new OTP is ${newOtp}`
    );

    res.status(200).json({
      status: true,
      message: "New OTP sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};



// ================= RESET PASSWORD =================

exports.resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "Admin not found",
      });
    }

    if (user.verifyotp !== 1) {
      return res.status(400).json({
        status: false,
        message: "OTP not verified",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.otp = null;
    user.verifyotp = 0;

    await user.save();

    res.status(200).json({
      status: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};



// ================= ADMIN PROFILE =================

exports.adminProfile = async (req, res) => {
  try {
    const admin = await Admin.findOne().select("name email role");

    if (!admin) {
      return res.json({
        status: false,
        message: "Admin not found",
      });
    }

    return res.json({
      status: true,
      data: admin,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};