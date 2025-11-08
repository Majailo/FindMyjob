import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("lancement de la verification d'auth");
    const token = localStorage.getItem("token"); // recuperation du token dans le navigateur du user
    // on envoi a la route de checktoken
    if (token) {
      console.log("il ya un token vérification: ", token);
      fetch("http://localhost:3000/checkToken", {
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include", // dans le cookie
      })
        .then((res) => {
          console.log("User Auth réponse : ", res.status);
          return res.json();
        })
        .then((data) => {
          console.log("donne reçus data: ", data);
          if (data.valid) {
            console.log("token valide user :", data.data);
            setUser(data.data);
            console.log("donne de user.data ", data.data);
          }
          // else {
          //   setUser(null);
          //   localStorage.removeItem("token"); //on supprimer le vieux token
          // }
        })
        .catch((error) => {
          setUser(null);
          console.log("erreur sur le checktoken", error);
          localStorage.removeItem("token"); //suppresion du token
        })
        .finally(() => {
          console.log("controle de la verification à false");
          setLoading(false); //on arret le chargement
        });
    } else {
      setLoading(false); // pas de chargement si pas de token comme le chocolat
    }
  }, []);

  return { user, loading }; // return null si pas de cookie connecté sinon info user
}
