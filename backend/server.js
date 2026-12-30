const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcrypt");
const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/winkup")
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed", error);
    })
app.use(cors({
    origin: "http://127.0.0.1:5500"
}))
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.post("/signup", async (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            success: false,
            message: "Request body is required"
        });
    }
    let fullname = req.body.fullname;
    let email = req.body.email;
    const password = req.body.password;
    if (typeof fullname !== "string" || typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            success: false,
            message: "Invalid input type."
        });
    }
    fullname = fullname.trim();
    email = email.trim().toLowerCase();

    if (!fullname || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"

        });
    }
    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters"
        });
    }
    if (fullname.length > 20) {
        return res.status(400).json({
            success: false,
            message: "Full name cannot exceed 20 characters"
        });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Email is invalid"
        });
    }
    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            success: false,
            message: "Password cannot exceed 72 bytes"
        });

    }
    try {
        const hashedPassword = await
            bcrypt.hash(password, 10);
        await User.create({
            fullname: fullname,
            email: email,
            password: hashedPassword
        });
        res.status(201).json({
            success: true,
            message: "Account created successfully"
        });


    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
})
app.listen(5000);