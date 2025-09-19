const User = require("../models/usermodel")
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv= require("dotenv").config();

const register = async (req, res) => {
    const { username, password, contact_no,fullname } = req.body;

    try {

        const hashpassword = await bcrypt.hash(password, 10);
        const newUser = new User({fullname, username, password: hashpassword, contact_no });
        await newUser.save();

        res.status(201).json({ message: "User register successful " + username });

    } catch (error) {
        res.status(400).json({ message: "Something went wrong "+error });

    }
}

const login =   async (req,res) => {

    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {

            return res.status(404).json({message:"user not found"});
        }

        const ismatch= await bcrypt.compare(password, user.password);

        if(!ismatch)
        {
            return res.status(404).json({message:"Invalid password"});
        }

        const jwt_token=jwt.sign(
            {id:user._id,},
            process.env.JWT_SCREET,
            {expiresIn:"1h"}
        )

        res.status(200).json({"user login successful" : jwt_token});

    } catch (error) {
        res.status(404).json({messgae:"Something went wrong"})
    }

}

module.exports = {
    register, login
}