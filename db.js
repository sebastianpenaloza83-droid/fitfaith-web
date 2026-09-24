const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // Tu usuario de MySQL
  password: 'Andeteiquer007*',          // contraseña de MySQL
  database: 'FitFaith_db' // <-- Actualizado a FitFaith_db
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('✅ Conexión exitosa a MySQL (FitFaith_db)');
});

module.exports = connection;