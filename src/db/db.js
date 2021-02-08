var sqlite3 = require('sqlite3');
var db = new sqlite3.Database(__dirname + '/../../menuscol.db');
module.exports = db;
