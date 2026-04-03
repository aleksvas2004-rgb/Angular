let mysql = require('mysql');

let link = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})

link.connect((err) => {
    if (err) return console.error(err.message);
    console.log("Połączono z serwerem MySQL")
})

module.exports = link;