const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '0000', // coloque sua senha se tiver
    database: 'usuarios'
});



connection.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco:', err);
        return;
    }
    console.log('MySQL conectado com sucesso!');
});

module.exports = connection;
