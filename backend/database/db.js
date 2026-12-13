const Datastore = require("nedb");

const usersDB = new Datastore({
  filename: "./database/users.db",
  autoload: true,
});

module.exports = {
  usersDB,
};