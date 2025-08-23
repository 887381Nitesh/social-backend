const express = require("express")
const app = express()
const mongoose = require("mongoose")
require("dotenv").config()
const cors = require("cors")
const {OtpRouter} = require("./Routes/otpRoutes")
const cookieParser = require("cookie-parser")



app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(OtpRouter)


mongoose.connect(process.env.MONGO_URL)
.then(()=> {
    console.log("db connected Successfully")

    app.listen(process.env.PORT,()=> {
        console.log("Server is running on port No " + process.env.PORT)
    })
})
.catch("Db not connected")


