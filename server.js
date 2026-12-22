require("dotenv").config();

const app = require("./src/app");
const connecttoDB = require("./src/config/db");

async function startServer() {
    try {
        await connecttoDB();

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();