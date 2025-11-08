import { connPool } from "./connection.service";

export async function deleteDate(table, id) {
  if(table && id) {
    try {
        const pool = connPool();

        //Permet de récupérer l'unique clé de mon dictionnaire
        const id_name = Object.keys(id)[0]
        pool.query(`DELETE FROM ${table} WHERE ${id_name}=${id[id_name]}`);
    } catch(err) {
      console.error(err)
    }
  } else {
    console.log(`Une de vos donnée est manquante : \n TABLE : ${table}\nID : ${id}`)
  }
}
