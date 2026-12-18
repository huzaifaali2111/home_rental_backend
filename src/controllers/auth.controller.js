import mongoose from "mongoose";

async function userLogin(req,res) {
    res.status(200).json({
        name : "huzaifa",
        roll: "453",
        new: "controller a gya jay "
    })
    
}



export default {
    userLogin,
}