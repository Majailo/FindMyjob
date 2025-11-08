import { useEffect, useState } from 'react';
import { getData } from '../../service/fetch/fetch.getData.service'
import { addData } from '../../service/fetch/fetch.addData.service';
import Card from './card/Card'
import './Apply.scss'

function Apply() {
  const [data, setData] = useState([]);
  const [show, setShow] = useState({ showapply: false });
  const [table, setTable] = useState({
    apply_id_apply: "",
    apply_id_advertissement: "",
    apply_id_users: "",
  });

  useEffect(() => {
    (async () => {
      const addr = await getData(null, "apply", "getData");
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
      <h1>Table apply</h1>
      <form
        onSubmit={(e) =>
          addDataBase(e, "apply", {
            id_advertissement: table.apply_id_advertissement,
            id_users: table.apply_id_users,
          })
        }
        className="app-apply-form"
      >
        <div className="app-apply-form-container">
          <label htmlFor="name">Id_advertissement</label>
          <input
            className="app-apply-form-container_input"
            value={table.apply_id_advertissement}
            onChange={handleChange}
            type="text"
            name="apply_id_advertissement"
          />
          <label htmlFor="headquarters">Id_users</label>
          <input
            className="app-apply-form-container_input"
            value={table.apply_id_users}
            onChange={handleChange}
            type="text"
            name="apply_id_users"
          />
          <input type="submit" value="Ajouter une entreprise" />
        </div>
      </form>

      <ul className={show.showapply ? "app-apply_show" : "app-apply_hidden"}>
        {data.map((val) => (
          <li key={val["id_apply"]}>
            <Card
              init_id_apply={val["id_apply"]}
              init_id_advertissement={val["id_advertissement"]}
              init_id_users={val["id_users"]}
            />
          </li>
        ))}
      </ul>
      <div className="app-apply">
        {show.showapply ? (
          <button
            className="app-apply_option"
            onClick={() => toggleShow({ ...data, showapply: !show.showapply })}
          >
            Afficher moins
          </button>
        ) : (
          <button
            className="app-apply_option"
            onClick={() => toggleShow({ ...data, showapply: !show.showapply })}
          >
            Afficher plus
          </button>
        )}
      </div>
    </>
  );
}

export default Apply;
