import { useState } from 'react'
import { updateData } from '../../../service/fetch/fetch.updateDate.service'
import { deleteDate } from '../../../service/fetch/fetch.deleteData.service'
import './Card.scss'

function Card({init_id_advertissement, init_contract, init_job, init_city, init_email, init_salary, init_workmode, init_id_companie}) {
    const [isEdit, setIdEdit] = useState({
        editadvertissement: false,
        id_advertissement: init_id_advertissement,
        contract: init_contract,
        job: init_job,
        city: init_city,
        email: init_email,
        salary: init_salary,
        workmode: init_workmode,
        id_companie: init_id_companie
    })

    const handleChangeData = (e) => {
        const { name, value } = e.target;
        setIdEdit((prev) => ({...prev, [name]: value}))
    }

    const handleChangeAdvertissement = () => {
        setIdEdit({...isEdit, editadvertissement: !isEdit.editadvertissement});
    };

    const updateAdvertissement = async (e, table, id) => {

        const data = {
            contract: isEdit.contract,
            job: isEdit.job,
            city: isEdit.city,
            salary: isEdit.salary,
            workmode: isEdit.workmode,
            email: isEdit.email,
            id_companie: isEdit.id_companie,
        }

        handleChangeAdvertissement();
        await updateData(e, data, table, id, "updateData")
    }

    const deleteAdvertissement = async (e, table, id) => {
        setIdEdit(prev => ({ ...prev, editadvertissement: null }));
        await deleteDate(null, table, id, "deleteData")
    }

 return (
    <>    
        {isEdit.editadvertissement === true ? (
            <form onSubmit={(e) => updateAdvertissement(e, "advertissement", { id_advertissement: init_id_advertissement })} className="app-card">
                <div className="app-card-content">
                    <input value={isEdit.contract} name="contract" onChange={handleChangeData} className="app-card-content_input" placeholder='Type de contrat' />
                    <input value={isEdit.job} name="job" onChange={handleChangeData} className="app-card-content_input" placeholder='Nom du poste' />
                    <input value={isEdit.city} name="city" onChange={handleChangeData} className="app-card-content_input" placeholder='Ville' />
                    <input value={isEdit.salary} name="salary" onChange={handleChangeData} className="app-card-content_input" placeholder='Salaire' />
                    <input value={isEdit.workmode} name="workmode" onChange={handleChangeData} className="app-card-content_input" placeholder='Mode de travail' />
                    <input value={isEdit.email} name="email" onChange={handleChangeData} className="app-card-content_input" placeholder='email' />
                    <input value={isEdit.id_companie} name="id_companie" onChange={handleChangeData} className="app-card-content_input" placeholder='id_companie' />
                </div>
                <input className="app-card_btn" type='submit' value="Valider" />
            </form>
        ) : isEdit.editadvertissement === false ? (
            <div className="app-card" id={`${init_id_advertissement}_card`}>
                <div className="app-card-content">
                    <span>{isEdit.id_advertissement}</span>
                    <span>{isEdit.contract}</span>
                    <span>{isEdit.job}</span>
                    <span>{isEdit.city}</span>
                    <span>{isEdit.salary}</span>
                    <span>{isEdit.workmode}</span>
                    <span>{isEdit.email}</span>
                    <span>{isEdit.id_companie}</span>
                </div>
                <div className="app-card-content-form">
                    <button className="app-card_btn" type="button" onClick={handleChangeAdvertissement}>Edit</button>
                    <form onSubmit={(e) => deleteAdvertissement(e, "advertissement", { id_advertissement: init_id_advertissement })}>
                        <input className="app-card_btn" type="button" value="Supprimer" onClick={(e) => deleteAdvertissement(e, "advertissement", {id_advertissement:init_id_advertissement})}/>
                    </form>
                </div>
            </div>
        ) : (
            <></>
        )}
    </>
  );
}

export default Card