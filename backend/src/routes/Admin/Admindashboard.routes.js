const router = require("express").Router();

const {getDashboardData} = require("../../controllers/Admin/Admin.dashboard.controller");


router.post("/dashboard", getDashboardData);

module.exports = router;