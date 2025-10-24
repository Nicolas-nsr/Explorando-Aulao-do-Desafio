// User model for in-memory DB
class User {
  constructor(id, email, password, points = 0) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.points = points;
  }
}
module.exports = User;
