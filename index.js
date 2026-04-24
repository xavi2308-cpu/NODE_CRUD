const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bdcolegio'
});

// 1. Necesitas este bloque para que la conexión se active
connection.connect((err) => {
    if (err) {
        console.error('Error conectando: ' + err.stack);
        return;
    }
    console.log('Conexión establecida con éxito.');

    // 2. AQUÍ es donde llamas a la función para que se ejecute al encender el script
    listarCursos();
});

function listarCursos() {
    const sql = 'SELECT * FROM cursos'; 
    connection.query(sql, (err, filas) => {
        if (err) {
            console.error('Error al leer los datos: ' + err.stack);
            return;
        }
        console.log('\n--- DATOS ACTUALES EN LA BASE DE DATOS ---');
        console.table(filas); 
        
        // Opcional: cerrar la conexión al terminar de leer
        connection.end(); 
    });
}
