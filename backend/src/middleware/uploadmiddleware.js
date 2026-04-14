const fs = require("fs");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const folderName = file.fieldname;

    const uploadpath = `uploads/${folderName}`;

    // Create the directory if it does't exist

    fs.mkdirSync(uploadpath, { recursive: true });

    cb(null, uploadpath);
  },

  filename: function (req, file, cb) {
    const fieldname = file.fieldname;

    const ext = path.extname(file.originalname);
    const uniqueFileName = `${uuidv4()}_${Date.now().toString()}${ext}`;

    cb(null, uniqueFileName);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB file size limit
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|pdf|/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(
      path.extname(file.originalname).toLowerCase(),
    );
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(
      new Error("Error : only images (jpeg , jpg , png ) pdf files ar allowed"),
    );
  },
});

// Middlweare for handling the specific fields

const uploadFields = upload.fields([
  { name: "profile_image", maxCount: 1 },
  { name: "category_image", maxCount: 1 },
  { name: "product_image", maxCount: 3 },
  { name: "admin_image", maxCount: 1 },
]);

const uploadMiddleware = (req, res, next) => {
  uploadFields(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ status: false, message: err.message });
    } else if (err) {
      return res.status(400).json({ status: false, message: err.message });
    }

    ["profile_image","category_image","product_image","admin_image"].forEach(
      (field) => {
        if (req.files[field]) {
          const filePath = req.files[field][0].path; // user "path" for local stroge
          const fileName = path.basename(filePath);
          req.body[field] = `${field}/${fileName}`;
        }
      },
    );
    next();
  });
};

module.exports = uploadMiddleware;