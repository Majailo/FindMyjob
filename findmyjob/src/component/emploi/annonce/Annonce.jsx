import Position from "../../shared/svg/Position";
import Euro from "../../shared/svg/Euro";
import Suitecase from "../../shared/svg/Suitecase";
import Clock from "../../shared/svg/Clock";
import Button from "../../shared/button/Button";
import "./Annonce.scss";
import { useState } from "react";

export default function Annonce({ id_advertissement, title, plocalisation, salary, contrat, name }) {
  const [annonce] = useState({
    _id_advertissement: id_advertissement,
    localisation: plocalisation,
    _title: title,
    _salary: salary,
    _contrat: contrat,
    _name: name
  });

  const link = () => {
    window.location.href = `/detail?id=${annonce._id_advertissement}`;
  }

  return (
    <>
      <div className="Annonce">
        <div className="MiniPicture">
          <img className="Miniature" src="Testimage.jpg" size="20px" />
        </div>
        <div className="Content">
          <div className="Titre">
            <h4 className="TitreAnnonce">{annonce._title}</h4>
            <h5 className="NomEntreprise">{annonce._name}</h5>
          </div>
          <div className="IconeAnnonce">
            <div className="IconContenu">
              <Position /> {annonce.localisation}
            </div>
            <div className="IconContenu">
              <Euro />
              {annonce._salary}€
            </div>
            <div className="IconContenu">
              <Suitecase />
              {annonce._contrat}
            </div>
            <div className="IconContenu">
              <Clock />
              Il y a 2 jours
            </div>
          </div>
          <div className="Tag">
            <span className="TagContent">React</span>
            <span className="TagContent">Angular</span>
            <span className="TagContent">.Net</span>
            <span className="TagContent">Python</span>
            <span className="TagContent">Git</span>
            <span className="TagContent">Jenkins</span>
          </div>
          <div className="BtAnnonce">
            <Button lib="Voir l'offre" onClick={link}/>
          </div>
        </div>
      </div>
    </>
  );
}
