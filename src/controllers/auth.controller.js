import mongoose from "mongoose";
import userModel from "../models/user.models.js";
import { success } from "zod";

async function userSignup(req, res) {

    const { name, email, phone, password, firebaseUid, userType, profileUrl, propertyPrefrences, location } = req.body;

    // check if useralready exist
    const exsitingUser = await userModel.findOne({
        $or: [{ email }, { phone }, { firebaseUid }],
    });

    if (exsitingUser) {
        return res.status(409).json({
            success: false,
            message: "user with this detail already exists"
        })
    }


    // creating new user
    const user = await userModel.create({
        ...req.body,
        isPhoneNumVerified: false,
    })

    const token = user.generateAccessToken();

    res.status(201).json({
        success: true,
        message: "user Generated Successfully ",
        user,
        token,
    })

}

async function userLogin(req, res) {
    const { identifier, password } = req.body
    const user = await userModel.findOne({
        $or: [{ email: identifier.toLowerCase() }, { phone: identifier }]
    }).select('+password');
    if (!user) {
        return res.status(401).json({
            success: false,
            message: "could not find your details"
        })
    }
    const isValidPassword = await user.comparePassword(password)
    if (!isValidPassword) {
        return res.status(401).json({
            success: false,
            message: "Wrong password"
        })
    }
    const token = user.generateAccessToken();
    res.cookie('token', token)

    return res.status(200).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name,
        },
        token
    })

}



export default {
    userSignup,
    userLogin
}
