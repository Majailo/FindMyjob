import "./FormAnnonce.scss";

import Button from "../shared/button/Button";

export default function FormAnnonce() {
  return (
    <>
      <div className="main_form">
        <form className="form_main" action="">
          <div className="bloc">
            <div className="doubleColonne">
              <div className="firstColonne">
                <div className="label_input">
                  <label className="label">Intitulé du poste: </label>
                  <input
                    name="intitule "
                    type="text"
                    placeholder="Web developpeur..."
                  />
                </div>
                <div className="label_input">
                  <label className="label">Localisation: </label>
                  <input
                    className="input"
                    name="localisation"
                    type="text"
                    placeholder="Montpellier."
                  />
                </div>
                <div className="label_input">
                  <label className="label">Date d'ouverture: </label>
                  <input className="input" name="dateOuverture" type="date" />
                </div>
              </div>
              <div className="secondColonne">
                <div>
                  <div className="label_input">
                    <label className="label">Type de contrat: </label>
                    <select className="input" name="type_contrat" id="">
                      <option value="CDI">CDI</option>
                      <option value="CDD">CDD</option>
                      <option value="Alternance">Alternance</option>
                      <option value="Stage">Stage</option>
                    </select>
                  </div>
                  <div className="label_input">
                    <label className="label">Salaire Annuel: </label>
                    <input
                      className="input"
                      name="salaire"
                      type="text"
                      placeholder="........€"
                    />
                  </div>
                </div>
                <div className="label_input">
                  <label className="label">Date de clôture: </label>
                  <input className="input" name="dateCloture" type="date" />
                </div>
              </div>
            </div>
            <textarea
              className="textarea"
              name="textdescritption"
              placeholder=" Description du poste..."
              // width="50px"
            ></textarea>
          </div>
          <div className="btdiv">
            <Button lib="Publier" />
          </div>
        </form>
      </div>
    </>
  );
}
