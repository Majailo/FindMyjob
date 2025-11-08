import { connPool } from './connection.service'

export async function addData(data, table) {
  if(data && table) {
    try {
        const pool = connPool();
        let iterationVar = [];
        let colonnes = [];
        let dataTab = []
        let iteration = 1;

        for (let key in data) {
          colonnes.push(key);
          dataTab.push(data[key]);
          iterationVar.push(`$${iteration}`)
          iteration++;
        }

        pool.query(`INSERT INTO ${table} (${colonnes.join(', ')}) VALUES (${iterationVar.join(', ')})`, dataTab);
          
      } catch(err) {
        console.error(err)
      }
    } else {
      console.log(`Une de vos donnée est manquante : \n DATA : ${data}\nTABLE : ${table}`)
  }
}