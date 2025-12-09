const mongoose = require("mongoose");
const sampleListings = require("./data");
const Listing  = require("../models/listing");


main().then( ()=>{ 
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}

const initDb = async ()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(sampleListings);
    console.log("Database Initialized with Sample Data");
}

initDb().then( ()=>{
    mongoose.connection.close();
});