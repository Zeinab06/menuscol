require('dotenv').config ( )
var express = require('express');
var bodyParser = require('body-parser');
var cors = require('cors');
var exigerAdmin  = require('./utils/auth');


var app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname + '/../public'));

app.use('/api',  require('./routes/auth'));
app.use('/api/menus', require('./routes/menus'));
app.use('/api/enfants', require('./routes/enfants'));
app.use('/api/admin', exigerAdmin, require('./routes/admin'));

app.use(function (err, req, res, _next) {
  res.status(500).send(err.stack);
});

var port = process.env.PORT || 4000;
app.listen(port, function () {
  console.log('MenuScol sur http://localhost:' + port);
});
//app.listen(4000, function () {
  //console.log('MenuScol sur http://localhost:4000');
//});
