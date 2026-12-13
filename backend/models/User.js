class User {
  constructor({
    name,
    email,
    password,
    education,
    department,
  }) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.education = education;
    this.department = department;
    this.createdAt = new Date();
  }
}

module.exports = User;