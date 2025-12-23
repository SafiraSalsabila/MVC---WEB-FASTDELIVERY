const BaseModel = require("./base");

module.exports = class ContentModel extends BaseModel {
  constructor() {
    super();
    this.collectionName = "content";
  }

  getlist(callback, filter = {}) {
    this.collection(this.collectionName)
      .find(filter)
      .toArray(callback);
  }
};
