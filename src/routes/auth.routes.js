const express = require("express");
const router = express.Router();
const authcontroller = require("../controller/auth.controller");


router.post("/register", authcontroller.useregistercontroll);
router.post("/login",authcontroller.userlogincontroller);

router.post("/logout",authcontroller.userlogoutcontroller)

module.exports = router;