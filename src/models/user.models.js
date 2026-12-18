import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is Required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        unique: [true, 'Email Already Exists'],
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(.\w{2,3})+$/, "Please Enter a valid email address"],
    },
    phone: {
        type: String,
        required: [true, "Phone Number is required"],
        unique: [true, 'Phone Number Already Exists'],
        trim: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false,
    },
    profileUrl: {
        type: String,
        trim: true,
        default: 'images/profile'
    },
    propertyPrefrences: {
        type: [String],
        default: [],
    },
    userType: {
        type: String,
        enum: {
            values: ['buyer', 'seller', 'admin']
        },
        default: 'buyer',
        required: true,
        lowercase: true,
        trim: true,
    },
    location: {
        type: {
            type: String,
            enum: ["Point"],
            default: "Point",
        },
        coordinates: {
            type: [Number],
            default: [0, 0],
        },
    },
    firebaseUid: {
        type: String,
        required: true,
        unique: true,
    },
    isPhoneNumVerified: {
        type: Boolean,
        default: false
    },


},
    {
        timestamps: true, toJSON: {
            transform: function (doc, ret) {
                delete ret.password; 
                delete ret.__v;      
                return ret;
            },
        },
    },
)

// pre fucntions
userSchema.pre('save', async function () {
    if (!this.isModified("password")) {
        return;
    }
    const hash = await bcrypt.hash(this.password, 8)
    this.password = hash
    return;

});


// custom methods 
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)

}

userSchema.methods.generateAccessToken =  function () {
    return jwt.sign(
        { _id: this._id, userType: this.userType },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
    );
}


const userModel = mongoose.model('user', userSchema)

export default userModel;
