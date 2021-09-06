// fonctions utilitaires
exports.formatDate = function (d) {
  var parts = d.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
};
