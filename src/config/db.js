const mongoose = require("mongoose");

async function connecttoDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error in connecting DB:", error.message);
        process.exit(1);
    }
}

module.exports = connecttoDB;