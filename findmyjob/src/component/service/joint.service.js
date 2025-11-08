import { connPool } from "./connection.service.js";

export async function jointTable(current_table, target_table, dict_id_current_target, column) {
  
  const id_name_target = Object.keys(dict_id_current_target)[0];
  const id_name_current = Object.keys(dict_id_current_target)[1];
  const id_current = dict_id_current_target[id_name_current];

  const pool = connPool();

  console.log("NAME:",id_name_target, "ID:",id_current, 'dict:',dict_id_current_target)

  const sql = column
      ? 
      `select * from ${current_table} LEFT JOIN ${target_table} ON ${current_table}.${id_name_target} = ${target_table}.${id_name_target};`
      :
      `SELECT * FROM ${current_table} LEFT JOIN ${target_table} ON ${current_table}.${id_name_target} = ${id_current};`;
      `SELECT * FROM ${current_table} LEFT JOIN ${target_table} ON ${current_table}.${id_name_target} = ${id_name_target}.${id_name_target} WHERE ${id_name_target}.${id_name_target} = ${id_current};`


  return await pool.query(sql);
}