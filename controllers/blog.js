const BaseController = require("./Base"),
  View = require("../views/base"),
  model = require("../models/content"); // ⬅ pastikan ini ada

module.exports = new (class BlogController extends BaseController {
  constructor() {
    super("Blog");
    this.content = null;
  }

  run(req, res, next) {
    model.setDB(req.db);
    const self = this;

    this.getContent(function () {
      const v = new View(res, "blog");
      v.render(self.content);
    });
  }

  runArticle(req, res, next) {
    model.setDB(req.db);
    const self = this;

    this.getArticle(req.params.id, function () {
      const v = new View(res, "inner");
      v.render(self.content);
    });
  }

  getContent(callback) {
    const self = this;
    this.content = {};

    model.getlist(
      function (err, records) {
        let blogArticles = "";

        if (records && records.length > 0) {
          records.forEach((record) => {
            blogArticles += `
              <section class="item">
                <img src="${record.picture}" alt="" />
                <h2>${record.title}</h2>
                <p>${record.text}</p>
                <br class="clear" />
                <hr />
              </section>
            `;
          });
        }

        self.content.blogArticles = blogArticles;
        callback();
      },
      { type: "blog" }
    );
  }

  getArticle(ID, callback) {
    const self = this;
    this.content = {};

    model.getlist(
      function (err, records) {
        if (records && records.length > 0) {
          self.content = records[0];
        }
        callback();
      },
      { ID: ID }
    );
  }
})();
