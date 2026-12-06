var token = null;

fetch('/api/menus').then(function (r) { return r.json(); }).then(function (menus) {
  var html = '';
  menus.forEach(function (m) {
    html += '<div class="menu"><b>' + m.date_affichee + '</b><br>' + m.entree + ' / ' + m.plat + ' (végétarien : ' + m.plat_vegetarien + ') / ' + m.dessert +
      (m.allergenes ? '<br><span class="alerte">Allergènes : ' + m.allergenes + '</span>' : '') + '</div>';
  });
  document.getElementById('menus').innerHTML = html;
});

function connexion() {
  fetch('/api/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: document.getElementById('email').value, motdepasse: document.getElementById('mdp').value })
  }).then(function (r) { return r.json(); }).then(function (data) {
    if (!data.token) { alert(data.message); return; }
    token = data.token;
    localStorage.setItem('token', token);
    document.getElementById('login').innerHTML = 'Connecté : ' + data.parent.nom;
    chargerEnfants();
  });
}

function chargerEnfants() {
  fetch('/api/enfants', { headers: { Authorization: 'Bearer ' + token } }).then(function (r) { return r.json(); }).then(function (enfants) {
    var html = '<h3>Mes enfants</h3>';
    enfants.forEach(function (e) {
      html += '<p>' + e.prenom + ' ' + e.nom + ' - ' + e.classe + ' - ' + e.ecole + ' - régime ' + e.regime +
        (e.allergies ? ' - <span class="alerte">allergies : ' + e.allergies + '</span>' : '') + '</p>';
    });
    document.getElementById('enfants').innerHTML = html;
  });
}



function chargerRepas() {
  var ecole = document.getElementById('ecole').value;
  var date = document.getElementById('dateRepas').value;
  fetch('/api/admin/repas?ecole=' + ecole + '&date=' + date, { headers: { Authorization: 'Bearer ' + token } }).then(function (r) { return r.json(); }).then(function (data) {
    if (data.message) { alert(data.message); return; }
    var html = '<h3>Repas du ' + date + ' pour l\'école ' + ecole + '</h3>';
    html += '<p>Nombre de repas par régime :</p><ul>';
    data.repas_par_regime.forEach(function (r) {
      html += '<li>' + r.regime + ' : ' + r.nombre_repas + '</li>';
    });
    html += '</ul>';
    if (data.allergies.length > 0) {
      html += '<p>Allergies présentes :</p><ul>';
      data.allergies.forEach(function (a) {
        html += '<li>' + a.allergies + '</li>';
      });
      html += '</ul>';
    } else {
      html += '<p>Aucune allergie signalée.</p>';
    }
    document.getElementById('resultatRepas').innerHTML = html;
  });
}

