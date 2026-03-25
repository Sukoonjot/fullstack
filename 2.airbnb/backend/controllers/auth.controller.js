import genToken from "../config/token.js";
import User from "../model/user.model.js"; 
import bcrypt from "bcryptjs"; 

export const signUp = async (req, res) => {
    try {
        let { name, email, password } = req.body;
    
        let existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        let hashPassword = await bcrypt.hash(password, 10);
        
        const newUser = await User.create({ 
            name, 
            email, 
            password: hashPassword 
        });

        let token = await genToken(newUser._id);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "development", 
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json(newUser);

    } catch (error) {
        return res.status(500).json({ message: `Signup error: ${error.message}` });
    }
};