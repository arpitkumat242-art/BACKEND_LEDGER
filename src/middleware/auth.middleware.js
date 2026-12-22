
const usermodel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const tokenblocklist = require("../model/blacklist.model")

async function authmiddleware(req, res, next) {
    try {
        // Get token from cookie or Authorization header
        const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;

        // Check token
        if (!token) {
            return res.status(401).json({
                message: "Unauthorized access, token is missing"
            });
        }

        const isblacklisted = await tokenblocklist.findOne({token})

        if(isblacklisted){
            return res.status(401).json({
                message:"unauthorized access ,token is invalide"
            })
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user using token's userID
        const user = await usermodel.findById(decoded.userID)

        if (!user) {
            return res.status(401).json({
                message: "Unauthorized access, user not found"
            });
        }

        // Attach user to request
        req.user = user;

        // Move to next middleware/controller
        next();

    } catch (error) {
    console.log("AUTH MIDDLEWARE ERROR:", error.message);

    return res.status(401).json({
        message: "Unauthorized access, invalid or expired token"
    });
}
}

async function authSystemUserMiddleware(req, res, next) {
    const token = req.cookies.token ||
        req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        });
    }
    const isblacklisted = await tokenblocklist.findOne({token})

        if(isblacklisted){
            return res.status(401).json({
                message:"unauthorized access ,token is invalide"
            })
        }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await usermodel.findById(decoded.userID)
    .select("+systemuser");

if (!user) {
    return res.status(401).json({
        message: "Unauthorized access, user not found"
    });
}

if (!user.systemuser) {
    return res.status(403).json({
        message: "Forbidden access, not a system user"
    });
}

        req.user = user;

        return next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized access, invalid or expired token"
        });
    }
}

module.exports = {authmiddleware ,authSystemUserMiddleware};
