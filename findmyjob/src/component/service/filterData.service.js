import { connPool } from "./connection.service.js";

export async function filterData(data, table){
    try {
        const pool = connPool();
        let contract = [];
        for (let key in data) {
            contract.push(`or contract = '${key}'`)
        }
        
        return data && !(data == {}) ? pool.query(`SELECT * FROM ${table} WHERE 1=0 ${contract.join(' ')}`)
                    : pool.query(`SELECT * FROM ${table}`)
    } catch (err) {
        console.error(err);
    }
}