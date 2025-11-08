import { connPool } from "./connection.service.js";

export async function userRole(email) {
  const pool = connPool();
  let role = "user";
  const user = await pool.query("SELECT role FROM users WHERE email = $1", [
    email,
  ]);
  if (user.rows && user.rows.length > 0) {
    if (user.rows[0].role) {
      role = user.rows[0].role;
    }
  }
  return role;
}
