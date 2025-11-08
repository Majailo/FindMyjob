import { Pool } from "pg";

export function connPool() {
    const pool = new Pool({
        user: "admin",
        host: "localhost",
        database: "postgres",
        password: "epitech",
        port: 5432,
    });
    return pool;
}
