
const accountmodel = require("../model/account.model")

async function createaccountcontroller(req,res){
    const user = req.body;

    const account = await accountmodel.create({
        user: req.user._id,
        currency: req.body.currency || "INR"
    });

    res.status(201).json({
        account
    })
}

async function getaccountcontroller(req,res){
    const accounts = await accountmodel.find({ user: req.user._id });

    return res.status(200).json({
        message: "Accounts fetched successfully",
        accounts
    });
}

async function getAccountBalanceController(req, res) {
    const { accountId } = req.params;

    console.log("Logged in User ID:", req.user._id);
    console.log("Requested Account ID:", accountId);

    const account = await accountmodel.findOne({
        _id: accountId,
        user: req.user._id
    });

    console.log("Found Account:", account);

    const balance = await account.getBalance();

    res.status(200).json({
        accountId: account._id,
        balance: balance
    })
}

module.exports = {
    createaccountcontroller,
    getaccountcontroller,
    getAccountBalanceController
}
