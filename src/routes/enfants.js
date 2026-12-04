var express = require('express');
var jwt = require('jsonwebtoken');
var db = require('../db/db');
var router = express.Router();

var SECRET = 'menuscol_jwt_secret_2021';

function formatDate(d) {
  var parts = d.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

function verifierToken(req) {
  var h = req.headers.authorization;
  if (!h) return null;
  try { return jwt.verify(h.replace('Bearer ', ''), SECRET); } catch (e) { return null; }
}

// liste des enfants avec allergies (utilisée par l'écran "Mes enfants")
router.get('/', function (req, res) {
  var user = verifierToken(req);
  if (!user) return res.status(401).json({ message: 'Non connecté' });
  var sql = 'SELECT enfants.*, ecoles.nom AS ecole FROM enfants JOIN ecoles ON ecoles.id = enfants.ecole_id where enfants.parent_id = ?';
  var params = [user.id];
  if (req.query.ecole) 
    {
      sql += ' AND enfants.ecole_id = ?' ;
      params.push(req.query.ecole);
    }
  db.all(sql, params ,function (err, rows) {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// mettre à jour les allergies d'un enfant
router.put('/:id/allergies', function (req, res) {
  var user = verifierToken(req);
  if (!user) return res.status(401).json({ message: 'Non connecté' });
  db.get('SELECT * FROM enfants WHERE id = ? AND parent_id = ?', [req.params.id, user.id], function (err, row) {
    if (!row) return res.status(404).json({ message: 'Enfant non trouvé' });
    db.run('UPDATE enfants SET allergies = ? WHERE id = ?', [req.body.allergies, req.params.id], function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ ok: true });
    });
  });
});

// inscriptions d'un enfant
router.get('/:id/inscriptions', function (req, res) {
  var user = verifierToken(req);
  if (!user) return res.status(401).json({ message: 'Non connecté' });
  db.get('SELECT * FROM enfants WHERE id = ? AND parent_id = ?', [req.params.id, user.id], function (err, row) {
    if (!row) return res.status(404).json({ message: 'Enfant non trouvé' });
    db.all('SELECT * FROM inscriptions WHERE enfant_id = ?', [req.params.id], function (err, rows) {
    if (err) return res.status(500).send(err.message);
    rows.forEach(function (i) { i.date_affichee = formatDate(i.date); });
    res.json(rows);
  });
  });
  
});

module.exports = router;
