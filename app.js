const express = require("express");
const path = require("path");
const lessMiddleware = require("less-middleware");

const indexRouter = require("./routes/index");
const blogRouter  = require('./routes/blog');

const app = express();

/**
 * VIEW ENGINE
 */
app.set("views", path.join(__dirname, "templates"));
app.set("view engine", "hbs");

/**
 * LESS MIDDLEWARE (WAJIB SEBELUM STATIC)
 */
app.use(
  lessMiddleware(path.join(__dirname, "public"), {
    force: true, // development mode
    preprocess: {
      path: (pathname) => pathname.replace("/stylesheets", "")
    }
  })
);

/**
 * STATIC FILES
 */
app.use(express.static(path.join(__dirname, "public")));

/**
 * BODY PARSER
 */
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

/**
 * 🔑 DATABASE INJECTION
 */
const { MongoClient } = require("mongodb");
const config = require("./config")();

const client = new MongoClient(
  `mongodb://${config.mongo.host}:${config.mongo.port}`
);

(async () => {
  await client.connect();
  console.log("✅ MongoDB connected (app.js)");
})();

app.use((req, res, next) => {
  req.db = client.db("fastdelivery");
  next();
});

/**
 * ROUTES
 */
app.use("/", indexRouter);
app.use('/blog', blogRouter);

/**
 * 404
 */
app.use((req, res, next) => {
  const err = new Error("Not Found");
  err.status = 404;
  next(err);
});

/**
 * ERROR HANDLER
 */
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.render("error", {
    message: err.message,
    error: err,
  });
});

module.exports = app;
