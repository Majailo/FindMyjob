import { connPool } from "./connection.service";

export async function getData(table) {
  const pool = connPool();
  const sql = `select * from ${table}`;
  return await pool.query(sql);
}