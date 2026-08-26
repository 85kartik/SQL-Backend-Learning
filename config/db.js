const { Pool } = require("pg");
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function connectDB() {
  try {
    const client = await pool.connect();
    console.log("Connected to sql server");
    client.release() 
  } catch (error) {
    console.log("error in connecting Sql server",error);
  }
}
connectDB();
module.exports = pool