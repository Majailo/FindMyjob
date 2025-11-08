import { useState } from 'react'
import { updateData } from '../../../service/fetch/fetch.updateDate.service'
import { deleteDate } from '../../../service/fetch/fetch.deleteData.service'
import './Card.scss'

function Card({init_id_detail, init_description, init_degree, init_experience, init_sector, init_id_advertissement}) {
    const [isEdit, setIdEdit] = useState({
        editdetail: false,
        id_detail: init_id_detail,
        description: init_description,
        degree: init_degree,
        experience: init_experience,
        sector: init_sector,
        id_advertissement: init_id_advertissement,
    })

    const handleChangeData = (e) => {
        const { name, value } = e.target;
        setIdEdit((prev) => ({...prev, [name]: value}))
    }

    const handleChangedetail = () => {
        setIdEdit({...isEdit, editdetail: !isEdit.editdetail});
    };

    const updatedetail = async (e, table, id) => {

        const data = {
            description: isEdit.description,
            degree: isEdit.degree,
            experience: isEdit.experience,
            sector: isEdit.sector,
            workmode: isEdit.workmode,
            id_advertissement: isEdit.id_advertissement,
        }

        handleChangedetail();
        await updateData(e, data, table, id, "updateData")
    }

    const deletedetail = async (e, table, id) => {
        setIdEdit(prev => ({ ...prev, editdetail: null }));
        await deleteDate(null, table, id, "deleteData")
    }

 return (
    <>    
        {isEdit.editdetail === true ? (
            <form onSubmit={(e) => updatedetail(e, "detail", { id_detail: init_id_detail })} className="app-card">
                <div className="app-card-content">
                    <input value={isEdit.description} name="description" onChange={handleChangeData} className="app-card-content_input" placeholder='Description' />
                    <input value={isEdit.degree} name="degree" onChange={handleChangeData} className="app-card-content_input" placeholder='Niveau etude' />
                    <input value={isEdit.experience} name="experience" onChange={handleChangeData} className="app-card-content_input" placeholder='expérience' />
                    <input value={isEdit.sector} name="sector" onChange={handleChangeData} className="app-card-content_input" placeholder="Salasecteur d'activité" />
                    <input value={isEdit.id_advertissement} name="id_advertissement" onChange={handleChangeData} className="app-card-content_input" placeholder='id_advertissement' />
                </div>
                <input className="app-card_btn" type='submit' value="Valider" />
            </form>
        ) : isEdit.editdetail === false ? (
            <div className="app-card" id={`${init_id_detail}_card`}>
                <div className="app-card-content">
                    <span>{isEdit.description}</span>
                    <span>{isEdit.degree}</span>
                    <span>{isEdit.experience}</span>
                    <span>{isEdit.sector}</span>
                    <span>{isEdit.id_advertissement}</span>
                </div>
                <div className="app-card-content-form">
                    <button className="app-card_btn" type="button" onClick={handleChangedetail}>Edit</button>
                    <form onSubmit={(e) => deletedetail(e, "detail", { id_detail: init_id_detail })}>
                        <input className="app-card_btn" type="button" value="Supprimer" onClick={(e) => deletedetail(e, "detail", {id_detail:init_id_detail})}/>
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