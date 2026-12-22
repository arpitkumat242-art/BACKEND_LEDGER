
const mongoose = require("mongoose");

const blacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "token is required"],
        unique: true
    },

},
    {
        timestamps: true
    }
);

blacklistSchema.index({craeteAt:1},
    {
        expireAfterSeconds : 60 * 60 *24 *3 //3 days
    }
)


const blacklistModel = mongoose.model("blacklist", blacklistSchema);

module.exports = blacklistModel;
