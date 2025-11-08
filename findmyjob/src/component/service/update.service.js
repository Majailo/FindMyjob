import { connPool } from './connection.service'
 
export async function update(data, table, id) {
  if(data && table && id) {
    try {
        const pool = connPool();

      //Permet de récupérer l'unique clé de mon dictionnaire
      const id_name = Object.keys(id)[0]
      for (let key in data) {
        pool.query(`UPDATE ${table} SET ${key} = $1 WHERE ${id_name}=${id[id_name]}`, [
            data[key],
          ]);
      }
    } catch(err) {
      console.error(err)
    }
  } else {
    console.log(`Une de vos donnée est manquante : \n TABLE : ${table}\nID : ${id}\nDATA : ${data}`)
  }
}