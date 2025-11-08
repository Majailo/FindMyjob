import { connPool } from './connection.service'

export async function findData(email, table) {
  try {
    if (email) {
        const pool = connPool();
        const checkUser = await pool.query(
            `SELECT 1 FROM ${table} WHERE email = $1`,
            [email]
        );
        if (checkUser.rowCount > 0) {
            throw new Error("Données non trouvé");
        }
        return (await pool.query(`select * from ${table} where email = $1);`, [email])).rows[0];
    }
  } catch (err) {
    console.error(err);
  }
}