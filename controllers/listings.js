const Listing = require("../models/listing.js");

module.exports.indexRoute = async (req, res) => {
    const newListings = await Listing.find({});
    res.render("listings/index.ejs", { newListings });
};

module.exports.newRoute = (req , res)=>{
    res.render("listings/new.ejs");
};

module.exports.newPostRoute =async (req , res)=>{
    const {title , description  , price , location , country ,image} = req.body ;
    const newListing = new Listing({
        title : title ,
        description : description ,
        price : price ,
        location : location ,
        country : country ,
        image : image
    })
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success" , "New listing is added");
    res.redirect("/listings");
};

module.exports.showRoute = async (req , res)=>{
    const {id} = req.params; 
    const listing = await Listing.findById(id) .populate({
      path: "reviews",populate: { path: "author" } // populate each review's author
    }).populate("owner");
    res.render("listings/show.ejs" , {listing});
    
};

module.exports.editRoute = async (req , res)=>{
    let {id} = req.params ;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
};

module.exports.updateRoute = async (req ,res)=>{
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
    req.flash("success" , "listing is updated");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyRoute = async (req , res)=>{
    let { id} =req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
};