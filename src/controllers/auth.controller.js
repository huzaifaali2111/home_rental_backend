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
        isPhoneNumVerified : false, 
    })

    const token = user.generateAccessToken();

    res.status(201).json({
        success: true,
        message: "user Generated Successfully ",
        user,
        token,
    })

}



export default {
    userSignup,
}
