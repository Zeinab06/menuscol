var db = require('./db');

db.serialize(function () {
  ['inscriptions', 'enfants', 'menus', 'parents', 'ecoles'].forEach(function (t) { db.run('DROP TABLE IF EXISTS ' + t); });
  db.run('CREATE TABLE ecoles (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT)');
  db.run('CREATE TABLE parents (id INTEGER PRIMARY KEY, email TEXT, motdepasse TEXT, nom TEXT, telephone TEXT, admin INTEGER DEFAULT 0)');
  db.run('CREATE TABLE enfants (id INTEGER PRIMARY KEY, prenom TEXT, nom TEXT, classe TEXT, ecole_id INTEGER, parent_id INTEGER, regime TEXT, allergies TEXT)');
  db.run('CREATE TABLE menus (id INTEGER PRIMARY KEY, date TEXT, entree TEXT, plat TEXT, plat_vegetarien TEXT, dessert TEXT, allergenes TEXT)');
  db.run('CREATE TABLE inscriptions (id INTEGER PRIMARY KEY, enfant_id INTEGER, date TEXT)');

  var ecoles = ['Jules Ferry', 'Les Tilleuls', 'Victor Hugo', 'Paul Bert', 'Marie Curie', 'Jean Moulin', 'La Fontaine', 'Pasteur', 'Louise Michel', 'Les Coquelicots', 'Simone Veil', 'Jacques Prévert'];
  ecoles.forEach(function (n, i) { db.run('INSERT INTO ecoles VALUES (?, ?, ?)', [i + 1, 'École ' + n, 'Villeneuve']); });

  var parents = [
    [1, 'admin@cuisine-centrale.fr', 'Admin2020!', 'Service cuisine centrale', '0100000000', 1],
    [2, 'sophie.leroy@mail.fr', 'sophie', 'Sophie Leroy', '0611223344', 0],
    [3, 'karim.haddad@mail.fr', 'karim123', 'Karim Haddad', '0622334455', 0],
    [4, 'ana.silva@mail.fr', 'azerty', 'Ana Silva', '0633445566', 0],
    [5, 'thomas.bernard@mail.fr', 'thomas2021', 'Thomas Bernard', '0644556677', 0]
  ];
  parents.forEach(function (p) { db.run('INSERT INTO parents VALUES (?, ?, ?, ?, ?, ?)', p); });

  var enfants = [
    [1, 'Léa', 'Leroy', 'CE2', 1, 2, 'standard', 'arachide'],
    [2, 'Hugo', 'Leroy', 'CP', 1, 2, 'standard', ''],
    [3, 'Inès', 'Haddad', 'CM1', 2, 3, 'sans porc', 'lait'],
    [4, 'Yanis', 'Haddad', 'GS', 2, 3, 'sans porc', ''],
    [5, 'Lucas', 'Silva', 'CM2', 3, 4, 'végétarien', 'gluten, œuf'],
    [6, 'Manon', 'Bernard', 'CE1', 1, 5, 'standard', 'fruits à coque'],
    [7, 'Noah', 'Bernard', 'MS', 1, 5, 'végétarien', '']
  ];
  enfants.forEach(function (e) { db.run('INSERT INTO enfants VALUES (?, ?, ?, ?, ?, ?, ?, ?)', e); });

  var menus = [
    ['2026-12-07', 'Carottes râpées', 'Sauté de porc, haricots verts', 'Omelette, haricots verts', 'Yaourt', 'lait, œuf'],
    ['2026-12-08', 'Potage de légumes', 'Poulet rôti, riz', 'Galette de lentilles, riz', 'Pomme', ''],
    ['2026-12-10', 'Salade verte', 'Poisson pané, purée', 'Gratin de légumes', 'Gâteau aux noix', 'poisson, gluten, lait, fruits à coque'],
    ['2026-12-11', 'Betteraves', 'Lasagnes bolognaises', 'Lasagnes aux légumes', 'Compote', 'gluten, lait']
  ];
  menus.forEach(function (m, i) { db.run('INSERT INTO menus VALUES (?, ?, ?, ?, ?, ?, ?)', [i + 1].concat(m)); });

  var id = 1;
  ['2026-12-07', '2026-12-08', '2026-12-10', '2026-12-11'].forEach(function (d) {
    [1, 2, 3, 4, 5, 6, 7].forEach(function (e) {
      if (!(d === '2026-12-10' && e === 2)) db.run('INSERT INTO inscriptions VALUES (?, ?, ?)', [id++, e, d]);
    });
  });
  console.log('Base MenuScol initialisée');
});
