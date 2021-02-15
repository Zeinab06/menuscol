var express = require('express');
var jwt = require('jsonwebtoken');
var db = require('../db/db');
var router = express.Router();

var SECRET = 'menuscol_jwt_secret_2021';

router.post('/login', function (req, res) {
  db.get('SELECT * FROM parents WHERE email = ? AND motdepasse = ?', [req.body.email, req.body.motdepasse], function (err, parent) {
    if (err || !parent) return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    var token = jwt.sign({ id: parent.id, email: parent.email, admin: parent.admin }, SECRET);
    res.json({ token: token, parent: parent });
  });
});

module.exports = router;
