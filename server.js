// imports
const express = require("express"); //importing express package
const app = express(); // creates a express application
const dotenv = require("dotenv").config(); //this allows me to use my .env values in this file
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
const userController = require(`./controllers/user.controller`);
const listingController = require(`./controllers/listing.controller`);
const reviewController = require(`./controllers/review.controller`);
const categoryController = require(`./controllers/category.controller`);

async function conntectToDB() {
  //connection to the database

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to Database");
  } catch (error) {
    console.log("Error Occured", error);
  }
}

conntectToDB(); // connect to database

// Middleware
app.use(express.static("public")); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride("_method"));
app.use(morgan("dev"));

// Routes go here
app.use(`/user`, userController);
app.use(`/listings`, listingController);
app.use(`/review`, reviewController);
app.use(`/categories`, categoryController);

app.get("/", (req, res) => {
  res.render("homepage.ejs");
});

app.listen(3000, () => {
  console.log("App is Running");
}); // listen on port 3000
