var express = require('express');
var _ = require('underscore');
var db = require('../db/db');
var router = express.Router();

function formatDate(d) {
  var parts = d.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

// menus publics
router.get('/', function (req, res) {
  db.all('SELECT * FROM menus', function (err, rows) {
    if (err) return res.status(500).send(err.message);
    rows.forEach(function (m) { m.date_affichee = formatDate(m.date); });
    res.json(_.sortBy(rows, 'date'));
  });
});

router.get('/:date', function (req, res) {
  db.get("SELECT * FROM menus WHERE date = '" + req.params.date + "'", function (err, m) {
    if (err) return res.status(500).send(err.message);
    if (!m) return res.status(404).json({ message: 'Pas de menu' });
    m.date_affichee = formatDate(m.date);
    res.json(m);
  });
});

module.exports = router;
