import { useEffect, useState } from 'react';
import { getData } from '../../service/fetch/fetch.getData.service';
import { addData } from '../../service/fetch/fetch.addData.service';
import Card from './card/Card'
import './Detail.scss'

function Detail() {
    const [data, setData] = useState([]);
    const [show, setShow] = useState({showdetail: false,});
    const [table, setTable] = useState ({
        detail_description: '', detail_degree: '', detail_experience: '', detail_sector: '', detail_id_advertissement: ''
    })

    useEffect(() => {
        (async () => {
            const addr = await getData(null, "detail", "getData");
            setData(addr);
        })();
    }, []);

    const toggleShow = (_data) => {
        setShow(() => _data);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTable((prev) => ({...prev, [name]: value}))
    }
  
    const addDataBase = async (e, table, data) => {
        await addData(e, data, table, "addData")
    }

    return (
        <>
            <h1>Table detail</h1>
            <form onSubmit={(e) => addDataBase(e, 'detail', {description: table.detail_description, degree: table.detail_degree, experience: table.detail_experience, sector: table.detail_sector, id_advertissement: table.detail_id_advertissement})} className="app-detail-form">
                <div className="app-detail-form-container">
                    <label htmlFor="contract">Description</label>
                    <input className="app-detail-form-container_input" value={table.detail_description} onChange={handleChange} type="text" name="detail_description" />
                    <label htmlFor="headquarters">Niveau d'étude</label>
                    <input className="app-detail-form-container_input" value={table.detail_degree} onChange={handleChange} type="text" name="detail_degree" />
                    <label htmlFor="email">Experience</label>
                    <input className="app-detail-form-container_input" value={table.detail_experience} onChange={handleChange} type="text" name="detail_experience" />
                    <label htmlFor="password">Secteur</label>
                    <input className="app-detail-form-container_input" value={table.detail_sector} onChange={handleChange} type="text" name="detail_sector" />
                    <label htmlFor="password">Id_advertissement</label>
                    <input className="app-detail-form-container_input" value={table.detail_id_advertissement} onChange={handleChange} type="text" name="detail_id_advertissement" />
                    <input type="submit" value="Ajouter une annonce" />
                </div>
            </form>

        <ul className={show.showdetail ? "app-detail_show" : "app-detail_hidden"}>
            {data.map((val) => (
            <li key={val["id_detail"]}>
                <Card
                    init_id_detail={val["id_detail"]}
                    init_description={val["description"]}
                    init_degree={val["degree"]}
                    init_experience={val["experience"]}
                    init_sector={val["sector"]}
                    init_id_advertissement={val["id_advertissement"]}
                />
            </li>
            ))}
        </ul>
        <div className="app-detail">
            {show.showdetail ? (
            <button
                className="app-detail_option"
                onClick={() => toggleShow({ ...data, showdetail: !show.showdetail })}
            >
                Afficher moins
            </button>
            ) : (
            <button
                className="app-detail_option"
                onClick={() => toggleShow({ ...data, showdetail: !show.showdetail })}
            >
                Afficher plus
            </button>
            )}
        </div>
        </>
    );

}

export default Detail