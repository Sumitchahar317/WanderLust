const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const {isLoggedIn ,isOwner} = require("../middleware.js");
const listingController = require("../controllers/listings.js");

// listings index route
router.get("/", listingController.indexRoute );

// New listing  route
router.get("/new" , isLoggedIn , listingController.newRoute);
router.post("/" , listingController.newPostRoute);


// individual listing route (Show Route)
router.get("/:id" , listingController.showRoute);

// edit listing route
router.get("/:id/edit" , isLoggedIn, isOwner,listingController.editRoute);

// update route
router.put("/:id" ,isLoggedIn, isOwner , listingController.updateRoute);

// destroy route
router.delete("/:id" ,isLoggedIn,isOwner, listingController.destroyRoute);



module.exports = router;