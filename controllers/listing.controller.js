const router = require("express").Router();
const Listing = require("../models/Listing");
const Category = require("../models/categories");

// GET /listings/new
router.get("/new", async (req, res) => {
  const categories = await Category.find();

  res.render("create-listing.ejs", {
    categories,
  });
});

// POST /listings
router.post("/", async (req, res) => {
  await Listing.create(req.body);
  res.redirect("/listings");
});

// GET /listings
router.get("/", async (req, res) => {
  const listings = await Listing.find().populate("category");

  res.render("all-listing.ejs", {
    listings,
  });
});

// GET /listings/:id/edit
router.get("/:id/edit", async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  const categories = await Category.find();

  res.render("edit-listing.ejs", {
    listing,
    categories,
  });
});

// PUT /listings/:id
router.put("/:id", async (req, res) => {
  await Listing.findByIdAndUpdate(req.params.id, req.body);

  res.redirect("/listings");
});

// DELETE /listings/:id
router.delete("/:id", async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);

  res.redirect("/listings");
});

module.exports = router;
