const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function run() {
  const sqlPath = path.join(__dirname, '..', 'sql', 'init.sql');
  if (!fs.existsSync(sqlPath)) throw new Error('init.sql not found');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    multipleStatements: true
  });
  await connection.query(sql);

  const pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'student_management',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306
  });

  // Insert dummy data
  await pool.query('DELETE FROM students');
  await pool.query('INSERT INTO students (name, age, email) VALUES ?',[ [
    ['Alice Johnson', 20, 'alice@example.com'],
    ['Bob Smith', 22, 'bob@example.com'],
    ['Carol Lee', 19, 'carol@example.com']
  ]]);

  console.log('Database seeded');
  await pool.end();
  await connection.end();
}

run().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});
