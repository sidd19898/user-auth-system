const mongoose = require("mongoose");
const { string } = require("zod");

const userschema = new mongoose.Schema(
    {
        name:{
            type:string,
            required:true,
            trim:true,
        },
        email:{
            type:string,
            required:true,
            unique:true,
            lowercase:true,
        },
        password:{
            type:String,
            required:true,
        },
    },
    {timestamps:true}
);

module.exports = mongoose.model("User",userschema);