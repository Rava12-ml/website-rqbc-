const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

async function main() {
  const username = process.argv[2];
  const password = process.argv[3];
  if (!username || !password) {
    console.error('Usage: node set_admin_password.js <username> <password>');
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 10);

  const pool = mysql.createPool({
    host: '127.0.0.1',
    port: 3309,
    user: 'root',
    password: 'kweis2+#81hdjG',
    database: 'rqbc_app',
    waitForConnections: true,
    connectionLimit: 1,
  });

  try {
    const [rows] = await pool.query('SELECT id FROM admins WHERE username = ?', [username]);
    if (rows.length) {
      await pool.query('UPDATE admins SET password_hash = ? WHERE username = ?', [hash, username]);
      console.log(`Updated password for ${username}`);
    } else {
      await pool.query('INSERT INTO admins (username, password_hash, display_name) VALUES (?, ?, ?)', [username, hash, username]);
      console.log(`Inserted admin ${username}`);
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(1);
  }
}

main();
