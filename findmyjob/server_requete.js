import { Pool } from "pg";

const pool = new Pool({
  user: "admin",
  host: "localhost",
  database: "postgres",
  password: "epitech",
  port: 5432,
});

pool.connect();

export async function add_user(name, surname, email, password) {
  try {
    if (!name || !surname || !email || !password) {
      throw new Error("Tous les champs sont requis");
    }

    const checkUser = await pool.query("SELECT 1 FROM users WHERE email = $1", [
      email,
    ]);

    const checkcompanie = await pool.query(
      "SELECT 1 FROM companie WHERE email = $1",
      [email]
    );

    if (checkUser.rowCount > 0 || checkcompanie.rowCount > 0) {
      throw new Error("Cet email est déjà utilisé");
    }

    const sql = `
    INSERT INTO users (name, surname, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING;
    `;
    const result = await pool.query(sql, [name, surname, email, password]);
    console.log(`Nouvel utilisateur ajouté: ${name} ${surname}`);

    return result.rows[0];
  } catch (err) {
    console.error(err);
  }
}

export async function add_companie(name, headquarters, email, password) {
  // console.log("OK");

  try {
    if (!name || !headquarters || !email || !password) {
      throw new Error("Tous les champs sont requis");
    }
    const checkUser = await pool.query("SELECT 1 FROM users WHERE email = $1", [
      email,
    ]);

    if (checkUser.rowCount > 0) {
      throw new Error("Cet email est déjà utilisé");
    }

    const sql = `
    INSERT INTO companie (name, headquarters, email, password)
    VALUES ($1, $2, $3, $4);
    `;
    const result = await pool.query(sql, [name, headquarters, email, password]);
    console.log(`Nouvelle compagnie ajouté: ${name} ${headquarters}`);

    return result.rows[0];
  } catch (err) {
    console.error(err);
  }
}

export async function find_companie(name, headquarters, email) {
  // console.log("OK");

  try {
    if (!name || !headquarters || !email) {
      throw new Error("Tous les champs sont requis");
    }

    const checkUser = await pool.query(
      "SELECT 1 FROM companie WHERE email = $1",
      [email]
    );
    if (checkUser.rowCount > 0) {
      throw new Error("Utilisateur non trouvé");
    }

    const sql = `
    select * from companie where email = $1);
    `;
    const result = await pool.query(sql, [email]);
    console.log(`Compagnie trouvé: ${email}`);

    return result.rows[0];
  } catch (err) {
    console.error(err);
  }
}

export async function find_user(email) {
  // console.log("OK");
  // cette fonction cherche l utilisateuret renvoi false si il n'existe pas

  try {
    if (!email) {
      throw new Error("Tous les champs sont requis");
    }

    const checkUser = await pool.query("SELECT 1 FROM users WHERE email = $1", [
      email,
    ]);
    if (checkUser.rowCount === 0) {
      throw new Error("Utilisateur non trouvé ");
    }
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

export async function add_advertissement(
  id_companie = 1,
  email,
  contract,
  job,
  city,
  salary,
  publication,
  fin
) {
  // console.log("OK");

  try {
    if (
      !id_companie ||
      !contract ||
      !email ||
      !job ||
      !city | !salary | !publication | !fin
    ) {
      throw new Error("Tous les champs sont requis");
    }

    // const checkUser = await pool.query(
    //   "SELECT 1 FROM companie WHERE email = $1",
    //   [email]
    // );
    // if ((checkUser.rowCount = 0)) {
    //   throw new Error("Utilisateur non trouvé");
    // }

    const sql = `
    INSERT INTO advertissement (id_companie, contract ,email ,job ,city , salary ,publication ,fin)
    VALUES ($1, $2, $3, $4 , $5, $6, $7,$8);
    `;
    const result = await pool.query(sql, [
      id_companie,
      contract,
      email,
      job,
      city,
      salary,
      publication,
      fin,
    ]);
    console.log(`Annonce posté : ${id_companie},
      ${contract},
      ${email},
      ${job},
      ${city},
      ${salary},
      ${publication},
      ${fin}`);

    return result.rows[0];
  } catch (err) {
    console.error(err);
  }
}

export async function testbdd() {
  const sql = "select * from advertissement";
  const result = await pool.query(sql);
  console.log("requette passé");
  // console.log(result);
  return result;
}

// const bcrypt = require("bcrypt");
// const saltRounds = 12;

// const hashPassword = async (plainPassword) => {
//   try {
//     const salt = await bcrypt.genSalt(saltRounds);
//     const hashedPassword = await bcrypt.hash(plainPassword, salt);
//     console.log("Mot de passe haché :", hashedPassword);
//     return hashedPassword;
//   } catch (error) {
//     console.error("Erreur lors du hachage du mot de passe :", error);
//     throw error;
//   }
// };

export async function getData(table) {
  const sql = `select * from ${table}`;
  return await pool.query(sql);
}

export async function update(data, table, id) {
  if (data && table && id) {
    try {
      //Permet de récupérer l'unique clé de mon dictionnaire
      const id_name = Object.keys(id)[0];
      for (let key in data) {
        pool.query(
          `UPDATE ${table} SET ${key} = $1 WHERE ${id_name}=${id[id_name]}`,
          [data[key]]
        );
      }
    } catch (err) {
      console.error(err);
    }
  } else {
    console.log(
      `Une de vos donnée est manquante : \n TABLE : ${table}\nID : ${id}\nDATA : ${data}`
    );
  }
}

export async function deleteDate(table, id) {
  if (table && id) {
    try {
      //Permet de récupérer l'unique clé de mon dictionnaire
      const id_name = Object.keys(id)[0];
      pool.query(`DELETE FROM ${table} WHERE ${id_name}=${id[id_name]}`);
    } catch (err) {
      console.error(err);
    }
  } else {
    console.log(
      `Une de vos donnée est manquante : \n TABLE : ${table}\nID : ${id}`
    );
  }
}

export async function addData(data, table) {
  if (data && table) {
    try {
      let iterationVar = [];
      let colonnes = [];
      let dataTab = [];
      let iteration = 1;

      for (let key in data) {
        colonnes.push(key);
        dataTab.push(data[key]);
        iterationVar.push(`$${iteration}`);
        iteration++;
      }

      pool.query(
        `INSERT INTO ${table} (${colonnes.join(
          ", "
        )}) VALUES (${iterationVar.join(", ")})`,
        dataTab
      );
    } catch (err) {
      console.error(err);
    }
  } else {
    console.log(
      `Une de vos donnée est manquante : \n DATA : ${data}\nTABLE : ${table}`
    );
  }
}
