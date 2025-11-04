// auth controller
import User from "../models/user.schema.js";
import { generateToken } from "../db/token.js";
import bcrypt from "bcrypt";

export const SignUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // Input validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = new User({ 
            name, 
            email, 
            password: hashedPassword 
        });

        // Save user to database
        const savedUser = await newUser.save();

        // Generate token with the saved user's ID
        const token = generateToken(savedUser);

        // Set HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Return success response without sensitive data
        const { password: _, ...userWithoutPassword } = savedUser.toObject();
        
        res.status(201).json({ 
            message: "User registered successfully",
            user: userWithoutPassword
        });
        
    } catch (error) {
        console.error('Signup error:', error);
        if (!res.headersSent) {
            res.status(500).json({ 
                message: error.message || "Internal server error" 
            });
        }
    }
}

export const SignIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }
        let token;
        try { 
            token = generateToken(user);
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Token Generation Failed" });
        }
        res.cookie("token", token,
         { httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 60 * 60 * 1000
         });
        res.status(200).json({ message: "User logged in successfully", user });
    } 
    catch (error) 
    {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export const SignOut = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ message: "User logged out successfully" });
    } 
    catch (error) 
    {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
