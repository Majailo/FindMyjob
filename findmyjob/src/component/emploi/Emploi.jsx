import "./Emploi.scss";
import FiltreBox from "./filterbox/Filtrebox";
import Annonce from "./annonce/Annonce";
import { useEffect, useState } from "react";
import { getData } from "../service/fetch/fetch.getData.service"
import { filterData } from "../service/fetch/fetch.filterData.service"
import { jointTable } from "../service/fetch/fetch.joint.service";

//Creation de l objet pour la mise à jours des changement par l user
function Emploi() {
  const [val, setVal] = useState([]);
  const [state, setState] = useState({
    finder: "",
    Salaire: "",
    CDI: false,
    CDD: false,
    Alterance: false,
    Stage: false,
    Bac_2: false,
    Bac_3: false,
    Bac_5: false,
  });

  const handleFiltresBox = (nouveauxFiltres) => {
    setState(nouveauxFiltres);
  };

  const handleChange = (e) => {
    const { name, value } = e.target; // on parse les elements de l input.
    setState((prev) => ({ ...prev, [name]: value })); // resconstruction de l objet
  };

  // creation d"un nouvelle constante via les donné du state  màj avec recuperation de l'event onsubmit
  const send = async (e) => {
    e.preventDefault();
    const data = {
      finder: state.finder,
      Salaire: state.Salaire,
      CDI: state.CDI,
      CDD: state.CDD,
      Alterance: state.Alterance,
      Stage: state.Stage,
      Bac_2: state.Bac_2,
      Bac_3: state.Bac_3,
      Bac_5: state.Bac_5,
    };

    let send_data = {}

    for(let value in data) {
      if(data[value]) send_data[value] = data[value];
    }
    const resultat = await filterData(e, send_data, "advertissement", "joblist");
    setVal(resultat);
  };

  useEffect(() => {
    (async () => {
      const resultat = await getData(null, "advertissement", "getData");
      for(let i = 0; i < resultat.length; i++) {
        const resultJoint = await jointTable(null, "advertissement", "companie", {id_companie: resultat[i]["id_companie"], id_advertissement: resultat[i]["id_advertissement"]}, true, "jointTable")
        setVal(resultJoint);
      }
      
    })();
  }, []);

  return (
    <>
      <div className="app-home">
        <div className="app-home-container">
          <h1 className="app-home-container_title">
            Rechercher rapidement une entreprise qui vous correspond.
          </h1>
          <h2 className="app-home-container_subtitle">
            Cibler les entreprises selon vos critères.
          </h2>
          <div className="app-home-container-research">
            <form onSubmit={send}>
              <input
                className="app-home-container-research_input"
                type="text"
                name="finder"
                onChange={handleChange}
              />
              <input
                className="app-home-container-research_btn"
                type="submit"
                value="trouver"
              />
            </form>
          </div>
        </div>
      </div>
      <div className="showPrincipal">
        <div className="test">
          <FiltreBox onFiltresChange={handleFiltresBox} />
        </div>
        <div className="AnnonceShort">
          <div className="ListBoxAnnonce">
            <div>
              {val.map((value) => (
                <div id={value["city"]} key={value["id_advertissement"]}>
                  <Annonce
                    id_advertissement={value["id_advertissement"]}
                    plocalisation={value["city"]}
                    title={value["job"]}
                    salary={value["salary"]}
                    contrat={value["contract"]}
                    name={value["name"]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Emploi;
