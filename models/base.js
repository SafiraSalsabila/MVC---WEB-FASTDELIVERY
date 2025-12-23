module.exports = class BaseModel {
  setDB(db) {
    this.db = db;
  }

  collection(name) {
    if (!this.db) {
      throw new Error("Database not set in model");
    }
    return this.db.collection(name);
  }
};
