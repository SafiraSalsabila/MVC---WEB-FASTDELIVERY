const BaseController = require("./BaseController");
const View = require("../views/View");

module.exports = class PageController extends BaseController {
  constructor() {
    super("Page");
  }

  run(req, res, next) {
    const page = req.params.page || "page";

    const v = new View(res, page);
    v.render({
      title: page.toUpperCase(),
      body: `This is ${page} page`
    });
  }
};
