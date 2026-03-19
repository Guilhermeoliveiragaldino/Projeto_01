import mysql from "mysql2/promise";

const conn = mysql.createPool ({
    host: "localhost",
    port: "3306",
    user: "root",
    password: "Escol@Mar@joara10",
    database: "crud_nodejs",
    waitForConnections: true,
    connectionLimit: 10,
    
});

export default conn;