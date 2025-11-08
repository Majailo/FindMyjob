import { useEffect, useState } from "react";
import { getData } from "../../service/fetch/fetch.getData.service";
import { addData } from "../../service/fetch/fetch.addData.service";
import Card from "./card/Card";
import "./Companie.scss";

function Companie() {
  const [data, setData] = useState([]);
  const [show, setShow] = useState({ showCompanie: false });
  const [table, setTable] = useState({
    companie_name: "",
    companie_headquarters: "",
    companie_email: "",
    companie_password: "",
  });

  useEffect(() => {
    (async () => {
      const addr = await getData(null, "companie", "getData");
      setData(addr);
    })();
  }, []);

  const toggleShow = (_data) => {
    setShow(() => _data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTable((prev) => ({ ...prev, [name]: value }));
  };

  const addDataBase = async (e, table, data) => {
    await addData(e, data, table, "addData");
  };

  return (
    <>
      <h1>Table COMPANIE</h1>
      <form
        onSubmit={(e) =>
          addDataBase(e, "companie", {
            name: table.companie_name,
            headquarters: table.companie_headquarters,
            email: table.companie_email,
            password: table.companie_password,
          })
        }
        className="app-companie-form"
      >
        <div className="app-companie-form-container">
          <label htmlFor="name">Prénom</label>
          <input
            className="app-companie-form-container_input"
            value={table.companie_name}
            onChange={handleChange}
            type="text"
            name="companie_name"
          />
          <label htmlFor="headquarters">Siège Social</label>
          <input
            className="app-companie-form-container_input"
            value={table.companie_headquarters}
            onChange={handleChange}
            type="text"
            name="companie_headquarters"
          />
          <label htmlFor="email">E-mail</label>
          <input
            className="app-companie-form-container_input"
            value={table.companie_email}
            onChange={handleChange}
            type="email"
            name="companie_email"
          />
          <label htmlFor="password">Mot de passe</label>
          <input
            className="app-companie-form-container_input"
            value={table.companie_password}
            onChange={handleChange}
            type="password"
            name="companie_password"
          />
          <input type="submit" value="Ajouter une entreprise" />
        </div>
      </form>

      <ul
        className={
          show.showCompanie ? "app-companie_show" : "app-companie_hidden"
        }
      >
        {data.map((val) => (
          <li key={val["id_companie"]}>
            <Card
              init_id_companie={val["id_companie"]}
              init_name={val["name"]}
              init_headquarters={val["headquarters"]}
              init_password={val["password"]}
            />
          </li>
        ))}
      </ul>
      <div className="app-companie">
        {show.showCompanie ? (
          <button
            className="app-companie_option"
            onClick={() =>
              toggleShow({ ...data, showCompanie: !show.showCompanie })
            }
          >
            Afficher moins
          </button>
        ) : (
          <button
            className="app-companie_option"
            onClick={() =>
              toggleShow({ ...data, showCompanie: !show.showCompanie })
            }
          >
            Afficher plus
          </button>
        )}
      </div>
    </>
  );
}

export default Companie;
