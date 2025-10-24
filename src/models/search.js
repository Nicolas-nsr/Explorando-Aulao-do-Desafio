// Search model for in-memory DB
class Search {
  constructor(id, userId, query, timestamp) {
    this.id = id;
    this.userId = userId;
    this.query = query;
    this.timestamp = timestamp;
  }
}
module.exports = Search;
