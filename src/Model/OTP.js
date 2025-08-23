const mongoose = require("mongoose")
const validator = require("validator")

const otpSchema = mongoose.Schema({
   otp  : {
    type: String,
    required : true,
    minlength : 6,
    trim : true
   },
   mail : {
    type : String,
    required : true,
    validate : function(val)
    {
        const isMailValid = validator.isEmail(val)
        {
            if(!isMailValid)
            {
                throw new error("Please enter a valid email")
            }
        }
    }
   
   },
   createdAt : {
    type : Date,
    default : Date.now(),
    expires : 60 * 2
}
})

const OTP = mongoose.model("otp",otpSchema)

module.exports={
    OTP
}