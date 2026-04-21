const Database = require('better-sqlite3');
const db = new Database('ppa.db');

const rows = db.prepare("SELECT DISTINCT classe FROM curriculum").all();
console.log(JSON.stringify(rows, null, 2));

const rows2 = db.prepare("SELECT * FROM curriculum WHERE classe = '2ª Classe' AND disciplina = 'Língua Portuguesa'").all();
console.log(JSON.stringify(rows2, null, 2));
