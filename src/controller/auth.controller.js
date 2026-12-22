
const usermodel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");
const blacklistModel = require("../model/blacklist.model");


async function useregistercontroll(req, res) {
    try {
        // Extract data from request body
        const { email, password, name } = req.body;

        // Check whether user already exists
        const isexits = await usermodel.findOne({
            email: email
        });

        if (isexits) {
            return res.status(422).json({
                message: "User already exists with this email",
                status: "failed"
            });
        }

        // Create new user
        const user = await usermodel.create({
            email,
            password,
            name
        });

        // Generate JWT token
        const token = jwt.sign(
            {
                userID: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "3d"
            }
        );

        // Send token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000
        });

        // Send response
       // Send response
res.status(201).json({
    message: "User registered successfully",
    status: "success",
    user: {
        _id: user._id,
        email: user.email,
        name: user.name
    },
    token
});

// Send registration email
await emailService.sendRegistrationEmail(user.email, user.name);

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            status: "failed"
        });
    }
}



async function userlogincontroller(req, res) {
    try {
        // Extract data from request body
        const { email, password } = req.body;

        // Check whether user exists
        const user = await usermodel.findOne({
            email: email
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
                status: "failed"
            });
        }

        // Compare password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
                status: "failed"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userID: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "3d"
            }
        );

        // Send token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000
        });

        // Send response
        return res.status(200).json({
            message: "User login successfully",
            status: "success",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        });
        

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            status: "failed"
        });
    }
}

async function userlogoutcontroller(req, res) {

    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;

    await blacklistModel.create({
        token: token
    });

    res.clearCookie("token");

    return res.status(200).json({
        message: "User logged out successfully"
    });
}

module.exports = { userlogincontroller,
    useregistercontroll,userlogoutcontroller

};
