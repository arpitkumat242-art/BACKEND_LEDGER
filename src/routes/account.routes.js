const express = require("express");
const router = express.Router();

const { authmiddleware } = require("../middleware/auth.middleware");

const {
    createaccountcontroller,
    getaccountcontroller,
   getAccountBalanceController 
} = require("../controller/account.controller");

router.post("/", authmiddleware, createaccountcontroller);

router.get("/", authmiddleware, getaccountcontroller);


router.get("/balance/:accountId", authmiddleware, getAccountBalanceController);

module.exports = router;