import mysql from 'mysql'
var conectar = mysql.createConnection({
      host     : 'localhost',
      user     : 'kinv',
      database : 'db_empresa',
      password : 'contraseña'
  });

  conectar.connect(function(err) {
      if (err) {
          console.error('Error en la conexion: ' + err.stack);
      return;
    }
 
        console.log('conexion exitosa ID: ' + conectar.threadId);
  });

  export {conectar}