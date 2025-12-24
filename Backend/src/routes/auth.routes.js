const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const {signupschema,loginschema} = require("../utils/auth.schema");
const { success } = require("zod");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/profile",authMiddleware,(req, res) => {
    res.json({
        success: true,
        message: "Protected route accesses",
        user: req.user,
    });
});

router.post("/signup", async (req, res, next) => {
    try{
        const data = signupschema.parse(req.body);

        const existinguser = await User.findOne({email:data.email});
        if (existinguser){
            return res.status(409).json({
                success:false,
                message:"Email already registered",
            });
        }

        const hashedpassword = await bcrypt.hash(data.password, 10);

        const user = await User.create({
            name:data.name,
            email:data.email,
            password:hashedpassword,
        });

        
        res.status(201).json({
            success: true,
            message: "signup successful",
            user:{
                id: user._id,
                name: user.name,
                email: user.email 
            },
        });
    }catch(err){
        err.status = 400;
        next(err);
    }
});

const {generateToken} = require("../utils/jwt");


router.post("/login", async (req,res,next)=>{
    try{
        const data = loginschema.parse(req.body);

        const user = await User.findOne({email:data.email});
        if (!user){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        const ispasswordcorrect = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!ispasswordcorrect){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password",
            });
        }

        const token = generateToken({
            id:user._id,
            email:user.email,
        });

        res.status(200).json({
            success:true,
            message:"login successful",
            token,
            user:{
                id: user._id,
                name: user.name,
                email:user.email,
            },
        });

    }catch(err){
        err.status = 400;
        next(err);
    }
});

module.exports = router;