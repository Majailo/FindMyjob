import express from "express";
import session from "express-session";

import cors from "cors";
import { hashPassword } from "./src/component/service/hashage.service/hashage.js";
import jwt from "jsonwebtoken";
import { checkPassword } from "./src/component/service/checkpassword.service.js";
import { userRole } from "./src/component/service/roleUser.service.js";
import {
  add_user,
  getData,
  update,
  deleteDate,
  addData,
} from "./server_requete.js";

import { jointTable } from "./src/component/service/joint.service.js";
import { filterData } from "./src/component/service/filterData.service.js";

const app = express();
const PORT = 3000;

app.use(
  session({
    secret: "38f7e5d8dx",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    },
  })
);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Permet de comprendre l'html et de traiter des structures complexes comme les tableaux, les objets, objets imbriqués ...
app.use(express.urlencoded({ extended: true }));

// Pour le traduire les réponses POST
app.use(express.json());

app.post("/register", async (req, res) => {
  try {
    if (req.session.userEmail !== undefined) {
      return res.status(409).json({ message: "Vous êtes déjà connecté" });
    }

    req.body.password = await hashPassword(req.body.password);
    console.log(req.body.password);
    const { name, surname, email, password } = req.body;
    console.log("Le password hasher est : ", password);

    const valid = await add_user(name, surname, email, password);
    if (!valid) {
      return res.status(409).json({ message: "L'utilisateur existe déjà" });
    }

    req.session.userEmail = email;

    // intégration du jwt :
    const secretKey = "Epitech";
    const token = jwt.sign({ email }, secretKey, { expiresIn: "1h" });

    // Sauvegarde de la session
    req.session.save((err) => {
      if (err) return res.status(500).json({ message: "Erreur session" });
      return res.status(201).json({ ok: true, email, token });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

app.post("/login", async (req, res) => {
  try {
    if (req.session.userEmail !== undefined) {
      console.log(" utilisateur deja connecté ", req.session.userEmail);
      return res.status(409).json({ message: "Vous êtes déjà connecté" });
    }
    const { email, password } = req.body;

    const isValid = await checkPassword(email, password);
    if (!isValid) {
      console.log("Mot de passe ou email incorrect pour :", email);
      return res
        .status(409)
        .json({ message: " adresse mail ou mot de passe incorrect" });
    }

    res.cookie("user", email);

    // intégration du jwt :
    const secretKey = "Epitech";
    const role = await userRole(email);
    console.log("Connexion réussie, rôle :", role);

    const token = jwt.sign({ email, role }, secretKey, { expiresIn: "30m" });

    // Sauvegarde de la session
    req.session.save((err) => {
      if (err) return res.status(500).json({ message: "Erreur session" });
      return res.status(201).json({ ok: true, email, token });
    });
  } catch (e) {
    res.status(500).json({ message: "Erreur serveur : " + e.message });
  }
});

app.post("/logout", (req, res) => {
  try {
    // on casse la session
    req.session.destroy((err) => {
      if (err) {
        return res
          .status(500)
          .json({ message: "Erreur lors de la déconnexion" });
      }

      // On Suppression le cookie
      res.clearCookie("connect.sid");
      console.log("cookie supprimé");

      return res.status(200).json({
        ok: true,
        message: "Déconnexion réussie",
      });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

app.post("/joblist", async (req, res) => {
  const { data, table } = req.body;
  const result = await filterData(data, table);
  res.json(result);
});

app.post("/getData", async (req, res) => {
  const table = req.body.table;
  let result = await getData(table);
  res.json(result);
});

app.get("/createjwt", async (req, res) => {
  console.log("requette de creation d'un jwt lancé");
  const creatTokenFromJson = (jsonData, option = { expiresIn: "45m" }) => {
    try {
      const secretKey = "Epitech";
      const token = jwt.sign(jsonData, secretKey, option);
      console.log("le token est : ", token);
      return token;
    } catch (error) {
      console.log("Error : ", error.message);
      return null;
    }
  };

  const jsonData = { email: "Usermail", password: "hashpassword" };
  // ici on peut utiliser le req.body pour avoir le mail et password en hash ou d'autre element
  // comme  const jsonData = req.body
  const token = creatTokenFromJson(jsonData);

  res.json({ token });
});

app.get("/checkToken", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1]; // recuperarion du token dans le headers du client
  const key = "Epitech"; // voir pour faire un fichier specifique des acces et clef du serveur !?

  try {
    const decode = jwt.verify(token, key);
    res.json({ valid: true, data: decode });
  } catch (err) {
    res.status(401).json({ valid: false, error: err.message });
  }
});

app.get("/admin", adminMiddleware, (req, res) => {
  console.log("acces admin validé par le middleware");
  // res.json({ message: "Bienvenue Maitre !" });
});

function authMiddleware(req, res, next) {
  const secretKey = "Epitech";

  if (req.session.userEmail) {
    return next();
  }

  const token = req.headers.authorization?.split(" ")[1]; // chemin  specifique du token
  if (!token) {
    return res
      .status(401)
      .json({ valid: false, message: " Pas de jwt dans le header " });
  }
  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ valid: false, message: "Token jwt invalide", err });
  }
}

function adminMiddleware(req, res, next) {
  const secretKey = "Epitech";
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Token manquant" });

  try {
    const decoded = jwt.verify(token, secretKey);
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Acces interdit : admin requis" });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalide", err });
  }
}
app.post("/updateData", authMiddleware, async (req) => {
  const { data, table, id} = req.body;
  await update(data, table, id)
})

app.post("/deleteData", async (req) => {
  const { table, id } = req.body;
  await deleteDate(table, id);
});

app.post("/addData", authMiddleware, async (req) => {
  const { data, table} = req.body;
  await addData(data, table)
})

app.post("/jointTable", async (req, res) => {
  const { current_table, target_table, dict_id_current_target, column } =
    req.body;
  const result = await jointTable(
    current_table,
    target_table,
    dict_id_current_target,
    column
  );
  res.json(result);
});

// Déramarage du serveur sur le port définit
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
