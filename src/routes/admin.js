var express = require('express');
var db = require('../db/db');
var router = express.Router();
var helpers = require('../utils/helpers');




// ajout d'un menu par la cuisine centrale
router.post('/menus', function (req, res) {
  var m = req.body;
  db.run('INSERT INTO menus (date, entree, plat, plat_vegetarien, dessert, allergenes) VALUES (?, ?, ?, ?, ?, ?)',
    [m.date, m.entree, m.plat, m.plat_vegetarien, m.dessert, m.allergenes], function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ id: this.lastID, date_affichee: helpers.formatDate(m.date) });
    });
});

// export de tous les comptes parents
router.get('/parents', function (req, res) {
  db.all('SELECT * FROM parents', function (err, rows) {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});


 router.get('/repas', function (req, res) {

  var ecole = req.query.ecole;
  var date = req.query.date;

  if (!ecole || !date) {
    return res.status(400).json({
      message: 'Veuillez renseigner une école et une date'
    });
  }

  var sql = 'SELECT enfants.regime, COUNT(*) AS nombre_repas ' +
            'FROM inscriptions ' +
            'JOIN enfants ON inscriptions.enfant_id = enfants.id ' +
            'WHERE enfants.ecole_id = ? AND inscriptions.date = ? ' +
            'GROUP BY enfants.regime';

  db.all(sql, [ecole, date], function (err, rows) {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
    
});

module.exports = router;
