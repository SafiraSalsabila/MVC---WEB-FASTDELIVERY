module.exports = class BaseView {
  constructor(res, template) {
    this.res = res;
    this.template = template;
  }

  render(data) {
    this.res.render(this.template, data);
  }
};
