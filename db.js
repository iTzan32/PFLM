var knex = require('knex');
var path = require('path');

var db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'estadis.sqlite')
  },
  useNullAsDefault: true
});

module.exports = db;
