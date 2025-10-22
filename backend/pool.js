const Pool = require('pg').Pool
const pool = new Pool({
  user: 'postgres',
  host: '127.0.0.1',
  database: 'electron',
  password: 'ihssane',
  port: 5432,
})

pool.on('error', (err, client) => {
    console.error('Unexpected error on idle client', err)
    process.exit(-1)
  })

  pool.connect( (err , connection) => {
      if (err) throw err;
      console.log('Database is connected successfully !');
      connection.release();
    }); 
    
module.exports = pool