const mongoose=require("mongoose");

const userschema= new mongoose.Schema({

    fullname:{
        type:String,
    },
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true,
    },

    contact_no:{
        type:String,
    }
  
},
    {
        timestamps:true,
    }
);

module.exports=mongoose.model("User",userschema);