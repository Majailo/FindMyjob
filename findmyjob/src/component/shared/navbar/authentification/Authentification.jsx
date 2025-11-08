import { useState } from "react";
import { useAuth } from "../../../../../hooks/useAuth";
import { createPortal } from "react-dom";
import "./Authentification.scss";
import Cross from "../../svg/Cross";
import Input from "../../input/Input";
import { useEffect } from "react";

function Authentification({ onClose }) {
  const { user, loading } = useAuth();
  const [isConnected, setIsConnected] = useState(false);

  const [state, setState] = useState({
    connection_email: "",
    connection_password: "",
    inscription_name: "",
    inscription_surname: "",
    inscription_phone: "",
    inscription_password: "",
    inscription_address: "",
    inscription_birth: "",
    inscription_date: "",
  });

  useEffect(() => {
    if (!loading && user) {
      setIsConnected(true);
    } else if (!loading && !user) {
      setIsConnected(false);
    }
  }, [user, loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateCookie = async (e) => {
    e.preventDefault();

    const data = {
      name: state.inscription_name,
      surname: state.inscription_surname,
      email: state.inscription_email,
      password: state.inscription_password,
    };

    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const json = await res.json();
      console.log("Inscription ok :", json);

      // stockage du token jwt dans le haders local de l user

      if (res.ok) {
        localStorage.setItem("token", json.token);
        alert(`Inscription réussie : ${json.email}`);
      } else {
        alert(`Erreur zone handclecreatcookie : ${json.message}`);
      }
    } catch (err) {
      console.error("Erreur requete POST sur handleCreateCookie:", err);
      alert("Erreur de communication avec le serveur");
    }
  };
  const handleLoginCookie = async (e) => {
    e.preventDefault();

    const data = {
      email: state.connection_email,
      password: state.connection_password,
    };

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const json = await res.json();
      console.log("Login OK :", json);
      if (res.ok) {
        localStorage.setItem("token", json.token);
        alert(`Connexion réussie! Bienvenue ${json.email}`);
        window.location.reload(); // refraichissement de page . test pour la route
      } else {
        alert(`Erreur sur logincookie : ${json.message}`);
      }
    } catch (err) {
      console.error("Erreur POST :", err);
      alert("Erreur de connexion au serveur");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include",
      });

      const json = await res.json();

      if (res.ok) {
        // suppression du token JWT dans le localStorage de l utilsiteur
        localStorage.removeItem("token");
        setIsConnected(false);
        alert("Déconnexion réussie !");
      } else {
        alert(`Erreur : ${json.message}`);
      }
    } catch (err) {
      console.error("erreur lors de la déconnexion:", err);
      alert("erreur de communication avec le serveur sur handlogout");
    }
  };

  return createPortal(
    <>
      <div className="app-identification_filtre"></div>
      <div className="app-identification">
        <div className="app-identification_close" onClick={onClose}>
          <Cross />
        </div>
        <div className="app-identification-content">
          <h1 className="app-identification-content_title">Authentification</h1>
        </div>
        <div className="app-identification-container">
          <form
            onSubmit={handleLoginCookie}
            className="app-identification-container-connection"
          >
            <div className="app-identification-container-subtitle">
              <h2 className="app-identification-container-subtitle_content">
                Connexion
              </h2>
            </div>
            <label className="app-identification_label" htmlFor="email">
              E-mail
            </label>
            <input
              className="app-identification_input"
              type="email"
              name="connection_email"
              onChange={handleChange}
              defaultValue={state.connection_email}
              placeholder="Saisir votre e-mail"
              required
            />
            <label className="app-identification_label" htmlFor="password">
              Password
            </label>
            <input
              className="app-identification_input"
              type="password"
              name="connection_password"
              onChange={handleChange}
              defaultValue={state.connection_password}
              placeholder="Saisir votre mot de passe"
              required
            />
            <Input value={"Connexion"} radius={4} />
          </form>
          <form
            onSubmit={handleCreateCookie}
            className="app-identification-container-inscription"
          >
            <div className="app-identification-container-subtitle">
              <h2 className="app-identification-container-subtitle_content">
                Inscription
              </h2>
            </div>
            <div className="app-identification-container-inscription-group">
              <div className="app-identification-container-inscription-group_order">
                <label className="app-identification_label" htmlFor="name">
                  Prénom
                </label>
                <input
                  className="app-identification_input"
                  type="text"
                  name="inscription_name"
                  placeholder="Saisir votre prénom"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="app-identification-container-inscription-group_order">
                <label className="app-identification_label" htmlFor="surname">
                  Nom
                </label>
                <input
                  className="app-identification_input"
                  type="text"
                  name="inscription_surname"
                  placeholder="Saisir votre nom"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <label className="app-identification_label" htmlFor="email">
              E-mail
            </label>
            <input
              className="app-identification_input"
              type="text"
              name="inscription_email"
              placeholder="Saisir votre e-mail"
              onChange={handleChange}
              required
            />
            <label className="app-identification_label" htmlFor="password">
              Mot de passe
            </label>
            <input
              className="app-identification_input"
              type="password"
              name="inscription_password"
              placeholder="Saisir un mot de passe"
              onChange={handleChange}
              required
            />
            <label className="app-identification_label" htmlFor="phone">
              Téléphone
            </label>
            <input
              className="app-identification_input"
              type="text"
              name="inscription_phone"
              placeholder="Saisir votre numéro de téléphone"
              onChange={handleChange}
              required
            />
            <label className="app-identification_label" htmlFor="address">
              Adresse
            </label>
            <input
              className="app-identification_input"
              type="text"
              name="inscription_address"
              placeholder="Saisir votre adresse"
              onChange={handleChange}
              required
            />
            <label className="app-identification_label" htmlFor="date">
              Date de naissance
            </label>
            <input
              className="app-identification_input"
              type="date"
              name="inscription_date"
              placeholder="Saisir votre date de naissance"
              onChange={handleChange}
              required
            />
            <Input value={"Inscription"} radius={4} />
          </form>
        </div>
      </div>
    </>,
    document.body
  );
}

export default Authentification;
