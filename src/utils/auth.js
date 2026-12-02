// Middleware : vérifier que l'appelant est admin
// 1. Lire le jeton dans l'en-tête authorization
// 2. Jeton absent ou invalide -> réponse 401
// 3. admin différent de 1 -> réponse 403
// 4. Sinon -> next()
var jwt = require('jsonwebtoken');
var SECRET = 'menuscol_jwt_secret_2021';


function exigerAdmin(req, res, next) {
  var h = req.headers.authorization;
  if (!h) return res.status(401).json({ message: 'Non connecté' });
  var user;
  try { user = jwt.verify(h.replace('Bearer ', ''), SECRET); } catch (e) { return res.status(401).json({ message: 'Non connecté' }); }
    if (user.admin!== 1) 
        return res.status(403).json({ message: 'Accès refusé' });
    next();
}

module.exports = exigerAdmin;