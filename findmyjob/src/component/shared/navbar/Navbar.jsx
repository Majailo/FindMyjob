import { Link } from "react-router-dom";
import { useState } from "react";
import Authentification from "./authentification/Authentification";
import Button from "../button/Button";
import "./Navbar.scss";

function Navbar() {
  const [isPopup, setIsPopup] = useState(false);

  const openPopup = () => setIsPopup(true);
  const closePopup = () => setIsPopup(false);

  return (
    <>
      <div className="app-navbar-marge"></div>
      <div className="app-navbar">
        <div className="app-navbar-container">
          <p className="app-navbar-container_logo">FindMyJob</p>
          <Link className="app-navbar-container_link" to="/emploi">
            Emplois
          </Link>
          <Link className="app-navbar-container_link" to="/entreprise">
            Entreprises
          </Link>
          <Link className="app-navbar-container_link" to="/article">
            Articles
          </Link>
          <Link to="/detail">Vers le detail</Link>
          <Link to="/admin">Vers la page admin</Link>
        </div>

        <div className="app-navbar-container">
          <button
            className="app-navbar-container_connexion"
            onClick={openPopup}
          >
            Connexion
          </button>
          {isPopup && <Authentification onClose={closePopup} />}
          <Button
            className="app-navbar-container_shared"
            lib="Publier une offre"
            width={"max-content"}
            pointer={true}
            height={36}
            color="white"
            border={[0, "rgb(128, 128, 128, 0.2)"]}
            radius={8}
          />
        </div>
      </div>
    </>
  );
}

export default Navbar;
