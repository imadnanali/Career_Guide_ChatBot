/* eslint-disable no-undef */
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Auth from "../models/auth.model.js";

// Register a new user
export const register = async (req, res) => {
    const { username, classes, interest, password } = req.body;

    if (!username || !classes || !interest || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const existingUser = await Auth.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new Auth({ username, classes, interest, password: hashedPassword });
        await newUser.save();
        console.log(process.env.SECRET_KEY);

        const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, { expiresIn: '1d' });
        res.status(201).json({ message: "User registered successfully", token, user: { id: newUser._id, classes: newUser.classes, interest: newUser.interest, username: newUser.username } });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const login = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const user = await Auth.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '1h' });
        res.status(200).json({ message: "Login successful", token, user: { id: user._id, username: user.username, classes: user.classes, interest: user.interest } });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    };
}

export const currentUser = async (req, res) => {
    let user = req.user;
    if (!user) {
        return res.status(401).json({ message: "user not exist" })
    };
    res.status(200).json({ user: user });
};