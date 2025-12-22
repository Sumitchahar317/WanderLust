const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");

const usersControllers = require("../controllers/users.js");


// SignUp
router.get("/signup" ,usersControllers.signupRoute );

router.post("/signup" , wrapAsync(usersControllers.signupPostRoute));

// Login

router.get("/login" , usersControllers.loginRoute);

router.post("/login" ,passport.authenticate('local', 
    { failureRedirect: '/login' , failureFlash : true }), 
    usersControllers.loginPostRoute);

//logout
router.get("/logout" , usersControllers.logoutRoute);



module.exports = router;