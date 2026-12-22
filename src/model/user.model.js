
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

// Create user schema
const userSchema = new mongoose.Schema({

    // Email validation
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "Invalid email address"
        ]
    },

    // Name validation
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },

    // Password validation
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must be at least 8 characters long"]
    },
    
        systemuser:{
            type:Boolean,
            default:false,
            immutable:true,
            select:false
        }
    

}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return;
    }

    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
});

// Compare password
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

// Create model
const usermodel = mongoose.model("user", userSchema);

module.exports = usermodel;
