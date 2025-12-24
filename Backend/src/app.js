const express = require("express");
const cors = require("cors");

const app = express();

//global middlewares
app.use(cors());
app.use(express.json());

//routes
const authroutes = require("./routes/auth.routes");
app.use("/api/auth", authroutes);

//global error handler
const errorhandler = require("./middlewares/error.middleware");
app.use(errorhandler);

module.exports =app