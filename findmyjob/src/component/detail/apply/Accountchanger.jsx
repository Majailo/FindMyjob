import { useState } from "react";
import "./Accountchanger.scss";
import Cross from "../../shared/svg/Cross";
import Input from "../../shared/input/Input";

function Accountchanger({ onClose }) {
  const [state, setState] = useState({
    update_email: "",
    update_password: "",
    update_name: "",
    update_surname: "",
    update_phone: "",
    update_address: "",
    update_birth: "",
    update_date: "",
  });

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
      name: state.update_name,
      surname: state.update_surname,
      email: state.inscription_email,
      password: state.update_password,
    };

    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // pour le cookie HTTPOnly
        body: JSON.stringify(data),
      });
      const json = await res.json();
      console.log("Inscription OK :", json);

      // stockage du jwt token en local de l user
      localStorage.setItem("token", json.token);
    } catch (err) {
      console.log("erreur de requette post vers register  ", err);
    }
  };

  const handleLoginCookie = async (e) => {
    e.preventDefault();

    const data = {
      email: state.update_email,
      password: state.update_password,
    };

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      const json = await res.json();
      console.log("Login OK :", json);

      // stockage du jwt token dans le navitateur de l user
      localStorage.setItem("token", json.token);
    } catch (err) {
      console.error("Erreur POST :", err);
    }
  };

  return (
    <>
      <div className="app-identification_filtre"></div>
      <div className="app-identification">
        <div className="app-identification_close" onClick={onClose}>
          <Cross />
        </div>
        <div className="app-identification-content">
          <h1 className="app-identification-content_title">
            Changer vos données
          </h1>
        </div>
        <div className="app-identification-container">
          <form
            onSubmit={handleCreateCookie}
            className="app-identification-container-inscription"
          >
            <div className="app-identification-container-subtitle">
              <h2 className="app-identification-container-subtitle_content">
                Vos données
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
    </>
  );
}

export default Accountchanger;
