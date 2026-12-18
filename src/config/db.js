import { connect } from "mongoose";

function connectDB() {
    connect(process.env.MONGO_URI, { dbName: "home_rental" })
        .then(() => {
            console.log("connected")
        })
        .catch(err => {
            console.log(err)
            process.exit(1)
        })

}

export default connectDB;