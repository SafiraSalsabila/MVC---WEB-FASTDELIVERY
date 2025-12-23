const BaseController = require("./Base");
const View = require("../views/View");
const ContentModel = require("../models/content");

module.exports = class HomeController extends BaseController {
  constructor() {
    super("Home");
    this.content = {};
  }

  run(req, res, next) {
    // ⛔ JANGAN buat model di constructor
    const model = new ContentModel();

    // 🔑 WAJIB: inject db
    model.setDB(req.db);

    model.getlist((err, records) => {
      if (err) return next(err);

      this.content.home = records || [];

      const v = new View(res, "index");
      v.render(this.content);
    }, { type: "home" });
  }
};
