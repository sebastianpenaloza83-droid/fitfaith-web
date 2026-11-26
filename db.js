const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // Usuario de MySQL
  password: 'Andeteiquer007*',          // Contraseña de MySQL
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