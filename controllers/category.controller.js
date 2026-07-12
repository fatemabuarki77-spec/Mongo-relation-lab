const router = require("express").Router();
const Category = require("../models/categories");
//app.use("/categories", categoryController);

// GET /categories/new
router.get("/new", (req, res) => {
  res.render("create-category.ejs");
});

// POST /categories
router.post("/", async (req, res) => {
  await Category.create(req.body);
  res.redirect("/categories");
});

// GET /categories
router.get("/", async (req, res) => {
  const categories = await Category.find();

  res.render("all-categories.ejs", {
    categories,
  });
});
module.exports = router;
