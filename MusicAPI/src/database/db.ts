
import 'dotenv/config';
import mysql from 'mysql2/promise';

// Create the connection pool for the local music database.
export const db = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'music',

  // Local development only: permits RSA key retrieval
  // when connecting without TLS.
  allowPublicKeyRetrieval: true,

  waitForConnections: true,
  connectionLimit: 10
});
