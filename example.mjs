import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.mysql_host,
  port: process.env.mysql_port,
  user: process.env.mysql_user,
  password: process.env.hirewire_db_key,
  database: process.env.mysql_db,
  waitForConnections: true,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true

});

try {
  const [rows] = await pool.query("SELECT * FROM job_listings;");
    console.log(rows);
} catch (e) {
  console.error(e);
} finally {
  pool.end();
}