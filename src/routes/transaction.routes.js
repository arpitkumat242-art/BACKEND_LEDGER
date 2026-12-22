const express = require("express");
const transactionRoutes = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const transactionController = require("../controller/transaction.controller");

transactionRoutes.post(
    "/",
    authMiddleware.authmiddleware,
    transactionController.createTransaction
);

transactionRoutes.post(
    "/system/initial-funds",
    authMiddleware.authSystemUserMiddleware,
    transactionController.createInitialFundsTransaction
);

module.exports = transactionRoutes;
