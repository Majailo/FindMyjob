import { useState } from "react";
import "./Filterbox.scss";

export default function FiltreBox({ onFiltresChange }) {
  const [state, setState] = useState({
    CDI: false,
    CDD: false,
    Alternance: false,
    Stage: false,
    Salaire: "",
    Bac_2: false,
    Bac_3: false,
    Bac_5: false,
  });

  // const handleChange = (e) => {
  //   const { name, value } = e.target; // on parse les elements de l input.
  //   setState((prev) => ({ ...prev, [name]: value })); // resconstruction de l objet
  // };

  const handleChange = (e) => {
    const { name, checked } = e.target; // le value de salaire non pris en compte ici a voir ...
    // const { name, value}= e.target;

    // mise a jours des filtres dans l objet
    const nouveauxFiltres = { ...state, [name]: checked };
    setState(nouveauxFiltres);

    // On envoie au parent à chaque changement
    onFiltresChange(nouveauxFiltres);
  };

  //   let result = {};
  //   for (value of data) {
  //     if (value == true) {
  //       result.push(value);
  //     }
  //   }
  //   console.log(result);
  // };

  return (
    <>
      <div className="SelectBarre">
        <div className="SelectBarreTitre">
          <span>Filtre</span>
          <span>Type de contrat</span>
        </div>

        <div className="CheckBox">
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              id="scales"
              name="CDI"
              checked={state.CDI}
            />
            <label>CDI</label>
          </div>
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              id="scales"
              name="CDD"
              checked={state.CDD}
            />
            <label>CDD</label>
          </div>
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              id="scales"
              name="Alternance"
              checked={state.Alternance}
            />
            <label>Alternance</label>
          </div>
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              id="scales"
              name="Stage"
              checked={state.Stage}
            />
            <label>Stage</label>
          </div>
        </div>

        <div className="CheckBox">
          <span className="Diplome">Diplome</span>

          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              name="Bac_2"
              id=""
              checked={state.Bac_2}
            />
            <label>Bac+2</label>
          </div>
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              name="Bac_3"
              id=""
              checked={state.Bac_3}
            />
            <label>Bac+3</label>
          </div>
          <div>
            <input
              onChange={handleChange}
              type="checkbox"
              name="Bac_5"
              id=""
              checked={state.Bac_5}
            />
            <label>Bac+5 ou plus </label>
          </div>
        </div>
          <div className="Salaire">
            <label className="SalaireInput">Salaire Annuel €</label>
            <input type="text" method="POST" size="10" />
          </div>
      </div>
    </>
  );
}
