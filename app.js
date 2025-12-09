const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing  = require("./models/listing");
const path = require("path");
const methodOverride = require('method-override');
const ejsMate = require("ejs-mate");

app.use(methodOverride('_method'));
app.set("view engine" , "ejs");
app.set("views" , path.join( __dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.engine("ejs" , ejsMate);
app.use(express.static(path.join(__dirname , "/public")));

main().then( ()=>{ 
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}


// edit listing route
app.get("/listings/:id/edit" , async (req , res)=>{
    let {id} = req.params ;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
})
// update route
app.put("/listings/:id" , async (req ,res)=>{
     const {title , description  , price , location , country ,image} = req.body ;
     const {id} = req.params;
     await Listing.findByIdAndUpdate(id , {
        title : title ,
        description : description ,
        price : price ,
        location : location ,
        country : country ,
        image : image
    });
    res.redirect("/listings");
})


// delete route
app.delete("/listings/:id" , async (req , res)=>{
    let { id} =req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})


//listings route
app.get("/listings" , async (req , res)=>{
   let newListings =  await Listing.find({});
    res.render("listings/index.ejs" , {newListings});
})



// New listing  route
app.get("/listings/new" , (req , res)=>{
    res.render("listings/new.ejs");
})
app.post("/listings" , async (req , res)=>{
    const {title , description  , price , location , country ,image} = req.body ;
    const newListing = new Listing({
        title : title ,
        description : description ,
        price : price ,
        location : location ,
        country : country ,
        image : image
    })
    await newListing.save();
    res.redirect("/listings");
})



// individual listing route (Show Route)
app.get("/listings/:id" , async (req , res)=>{
    const {id} = req.params; 
     let listing = await Listing.findById(id);
     res.render("listings/show.ejs" , {listing});
    
})


// home page route
app.get("/" , (req ,res )=>{
    res.send("Hii ! Welcome to WanderLust");
})


app.listen(8080 , ()=>{
    console.log("Server is listening on port 8080");
});