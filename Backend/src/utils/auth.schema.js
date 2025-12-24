const { z } = require("zod");

const signupschema = z.object({
    name: z.string().min(1, "name is required"),
    email: z.string().email("invalid email"),
    password: z.string().min(6, "password too short"),
    confirmpassword: z.string().min(6),
}).refine(data => data.password === data.confirmpassword,{
    message: "passwords do not match",
    path:["confirmpassword"],
});

const loginschema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

module.exports = {
    signupschema,
    loginschema,
};

