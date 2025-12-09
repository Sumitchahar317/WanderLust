const mongoose = require("mongoose");

const listSchema = new mongoose.Schema({
    title : {
        type : String ,

    },
    description : String ,

    price : Number ,
    
    image :  {
        filename : String ,
        url :{
            type : String ,
        default : "https://images.unsplash.com/photo-1761782623468-6374c2a887d1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070 ",
        set : (v)=> v==="" ? "https://images.unsplash.com/photo-1761782623468-6374c2a887d1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070 " : v 
     }
     },
    location  : String ,
    country : String ,


});

const Listing = mongoose.model("Listing" , listSchema);
module.exports = Listing ; 