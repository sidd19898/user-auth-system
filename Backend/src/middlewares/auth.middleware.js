const { success } = require("zod");
const {verifyToken} = require("../utils/jwt");

const authMiddleware = (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"unauthorizes",
            });
        }

        const token = authHeader.split(" ")[1];
        const decode = verifyToken(token);

        req.user = decode;
        next();
    }catch(error){
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};

module.exports = authMiddleware;