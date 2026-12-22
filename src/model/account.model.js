
const mongoose = require("mongoose")

const accountschema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "account must be associated with a user"],
        index: true
    },
    status: {
        type: String,
        enum: {
            values: ["active", "frozen", "closed"],
            message: "status must be either active, frozen, closed"
        },
        default: "active"
    },
    currency: {
        type: String,
        required: [true, "currency is required for creating account"],
        default: "INR"
    }

}, {
    timestamps: true
})

accountschema.index({ user: 1, status: 1 })
accountschema.methods.getBalance = async function () {
    const ledgerModel = require("./ledger.model");

    const ledger = await ledgerModel.find({
        account: this._id
    });

    let balance = 0;

    ledger.forEach((entry) => {
        if (entry.type === "CREDIT") {
            balance += entry.amount;
        } else if (entry.type === "DEBIT") {
            balance -= entry.amount;
        }
    });

    return balance;
};

const accountmodule = mongoose.model("account", accountschema);

module.exports = accountmodule;
