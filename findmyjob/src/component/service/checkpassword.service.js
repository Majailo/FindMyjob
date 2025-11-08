import { connPool } from "./connection.service.js";
import { verifyPassword } from "./hashage.service/hashage.js";

export async function checkPassword(repEmail, repPassword) {
  try {
    if (!repEmail || !repPassword) {
      throw new Error("Tous les champs doivent être saisis");
    }

    const pool = connPool();

    const result = await pool.query(
      "SELECT password FROM users WHERE email = $1",
      [repEmail]
    );

    if (result.rowCount === 0) {
      console.log("Utilisateur non trouvé");
      return false;
    }

    const Password = result.rows[0].password;

    const match = await verifyPassword(repPassword, Password);
    return match;
  } catch (error) {
    console.error("Erreur", error);
    return false;
  }
}
