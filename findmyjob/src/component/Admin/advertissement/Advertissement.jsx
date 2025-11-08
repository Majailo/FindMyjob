import { useEffect, useState } from 'react';
import { getData } from '../../service/fetch/fetch.getData.service'
import { addData } from '../../service/fetch/fetch.addData.service'
import Card from './card/Card'
import './Advertissement.scss'

function Advertissement() {
    const [data, setData] = useState([]);
    const [show, setShow] = useState({showadvertissement: false,});
    const [table, setTable] = useState ({
        advertissement_contract: '', advertissement_job: '', advertissement_city: '', advertissement_salary: '', advertissement_money: '', advertissement_email: '', advertissement_workmode: '', advertissement_id_companie: ''
    })

    useEffect(() => {
        (async () => {
            const addr = await getData(null, "advertissement", "getData");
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
            <h1>Table advertissement</h1>
            <form onSubmit={(e) => addDataBase(e, 'advertissement', {contract: table.advertissement_contract, job: table.advertissement_job, city: table.advertissement_city, salary: table.advertissement_salary, workmode: table.advertissement_workmode, email: table.advertissement_email, id_companie: table.advertissement_id_companie})} className="app-advertissement-form">
                <div className="app-advertissement-form-container">
                    <label htmlFor="contract">Contrat</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_contract} onChange={handleChange} type="text" name="advertissement_contract" />
                    <label htmlFor="headquarters">Job</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_job} onChange={handleChange} type="text" name="advertissement_job" />
                    <label htmlFor="email">City</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_city} onChange={handleChange} type="text" name="advertissement_city" />
                    <label htmlFor="password">Salary</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_salary} onChange={handleChange} type="text" name="advertissement_salary" />
                    <label htmlFor="password">Mode de travail</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_workmode} onChange={handleChange} type="text" name="advertissement_workmode" />
                    <label htmlFor="password">Id_companie</label>
                    <input className="app-advertissement-form-container_input" value={table.advertissement_id_companie} onChange={handleChange} type="number" name="advertissement_id_companie" />
                    
                    <input type="submit" value="Ajouter une annonce" />
                </div>
            </form>

        <ul className={show.showadvertissement ? "app-advertissement_show" : "app-advertissement_hidden"}>
            {data.map((val) => (
            <li key={val["id_advertissement"]}>
                <Card
                    init_id_advertissement={val["id_advertissement"]}
                    init_contract={val["contract"]}
                    init_job={val["job"]}
                    init_city={val["city"]}
                    init_salary={val["salary"]}
                    init_workmode={val["workmode"]}
                    init_id_companie={val["id_companie"]}
                />
            </li>
            ))}
        </ul>
        <div className="app-advertissement">
            {show.showadvertissement ? (
            <button
                className="app-advertissement_option"
                onClick={() => toggleShow({ ...data, showadvertissement: !show.showadvertissement })}
            >
                Afficher moins
            </button>
            ) : (
            <button
                className="app-advertissement_option"
                onClick={() => toggleShow({ ...data, showadvertissement: !show.showadvertissement })}
            >
                Afficher plus
            </button>
            )}
        </div>
        </>
    );

}

export default Advertissement