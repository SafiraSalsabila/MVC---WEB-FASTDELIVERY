const express = require("express");
const router = express.Router();

const HomeController = require("../controllers/Home");

/**
 * Home page
 */
router.get("/", function (req, res, next) {
  const controller = new HomeController();
  controller.run(req, res, next);
});

module.exports = router;
