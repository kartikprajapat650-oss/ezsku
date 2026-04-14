
const mongoose = require('mongoose');

// Define user Schema
const userSchema = new mongoose.Schema(
    {
    name:{
        type: String,
        // required:true,
    },
    email:{
        type: String,
        required:true,
        // unique:true
    },
    otp:{
          type: Number, 
        //    required:true,
        //    default:null
    },
     Country_code:{
        type: String,   
        // required: true
    },
    country:{
        type: String,   
        // required: true
    },
    mobile: {
     type: String,  
    //  required: true
    },
    status:{
     type: String,  
    
     default: 1 // 1 = Active, 0 = Inactive

   },
   verifyotp:{
      type: Number,  
    //  required: true
    default:false
   },

  image: {
    type: String,
    default: ""
   },
   profile_image:{
    type: String,
    default:null
   },
   
    password:{
        type: String,
        required:true  
    },
    role_id:{
        type:String,
    }
    },

    {
        timestamps: true,  //for createAt and updateAt
    }
);
// create User models

const user =  mongoose.model('User', userSchema);


module.exports= user;

