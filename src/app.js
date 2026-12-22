const express = require("express")
const authrouter = require("./routes/auth.routes")
const cookieparser = require("cookie-parser")
const accountrouter = require("./routes/account.routes");
const transactionroutes = require("./routes/transaction.routes")

const app = express();

app.use(express.json());
app.use(cookieparser());


app.use("/api/auth" , authrouter);
app.use("/api/account", accountrouter);
app.use("/api/transaction" , transactionroutes);


module.exports = app;