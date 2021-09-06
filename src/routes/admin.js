var express = require('express');
var db = require('../db/db');
var router = express.Router();

function formatDate(d) {
  var parts = d.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

// ajout d'un menu par la cuisine centrale
router.post('/menus', function (req, res) {
  var m = req.body;
  db.run('INSERT INTO menus (date, entree, plat, plat_vegetarien, dessert, allergenes) VALUES (?, ?, ?, ?, ?, ?)',
    [m.date, m.entree, m.plat, m.plat_vegetarien, m.dessert, m.allergenes], function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ id: this.lastID, date_affichee: formatDate(m.date) });
    });
});

// export de tous les comptes parents
router.get('/parents', function (req, res) {
  db.all('SELECT * FROM parents', function (err, rows) {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

module.exports = router;
