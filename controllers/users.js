const User = require("../models/user.js");

module.exports.signupRoute = (req, res)=>{
 res.render("user/signUp.ejs");
};
module.exports.signupPostRoute = async(req ,res)=>{
   try{
    const{username , email, password} = req.body;
    const newUser = new User({username , email});
    const registeredUser = await User.register(newUser , password);
    req.login(registeredUser , (err)=>{
        if(err){
            return next(err);
        }
        req.flash("success" , "Welcome to wanderlust !");
        res.redirect("/listings");
    })
    
   }
   catch(e){
    req.flash("error" , e.message);
    res.redirect("/signup");
   }
};

module.exports.loginRoute = (req ,res)=>{
    res.render("user/login.ejs");
};
module.exports.loginPostRoute = async(req ,res)=>{
    req.flash("success", "Welcome back to WanderLust!")
    res.redirect("/listings");
};

module.exports.logoutRoute =  (req ,res, next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
    req.flash("success" , "You are successfully loged out ");
    res.redirect("/listings");
    })
};