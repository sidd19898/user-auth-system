const app = require("./app");
const connectdb = require("./config/db");
require("dotenv").config();

const port = process.env.PORT ||3000;

connectdb();

app.listen(port,()=>{
    console.log(`server running on port ${port}`);
});