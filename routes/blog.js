const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blog");

/* BLOG LIST */
router.get("/", (req, res, next) => {
  blogController.run(req, res, next);
});

/* BLOG DETAIL */
router.get("/:id", (req, res, next) => {
  blogController.runArticle(req, res, next);
});

module.exports = router;
