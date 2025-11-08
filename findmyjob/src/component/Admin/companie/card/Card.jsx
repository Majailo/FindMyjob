import { useState } from 'react'
import { updateData } from '../../../service/fetch/fetch.updateDate.service'
import { deleteDate } from '../../../service/fetch/fetch.deleteData.service'
import './Card.scss'

function Card({init_id_companie, init_name, init_headquarters, init_email, init_password}) {
    const [isEdit, setIdEdit] = useState({
        editcompanie: false,
        id_companie: init_id_companie,
        name: init_name,
        headquarters: init_headquarters,
        email: init_email,
        password: init_password,
    })

    const handleChangeData = (e) => {
        const { name, value } = e.target;
        setIdEdit((prev) => ({...prev, [name]: value}))
    }

    const handleChangeCompanie = () => {
        setIdEdit({...isEdit, editcompanie: !isEdit.editcompanie});
    };

    const updateCompanie = async (e, table, id) => {

        const data = {
            name: isEdit.name,
            headquarters: isEdit.headquarters,
            email: isEdit.email,
            password: isEdit.password,
        }

        handleChangeCompanie();
        await updateData(e, data, table, id, "updateData")
    }

    const deleteCompanie = async (e, table, id) => {
        setIdEdit(prev => ({ ...prev, editcompanie: null }));
        await deleteDate(null, table, id, "deleteData")
    }

 return (
    <>    
        {isEdit.editcompanie === true ? (
            <form onSubmit={(e) => updateCompanie(e, "companie", { id_companie: init_id_companie })} className="app-card">
                <div className="app-card-content">
                    <input value={isEdit.name} name="name" onChange={handleChangeData} className="app-card-content_input" placeholder='Prénom' />
                    <input value={isEdit.headquarters} name="headquarters" onChange={handleChangeData} className="app-card-content_input" placeholder='Siège social' />
                    <input value={isEdit.email} name="email" onChange={handleChangeData} className="app-card-content_input" placeholder='email' />
                    <input value={isEdit.password} name="password" onChange={handleChangeData} className="app-card-content_input" placeholder='mdp' />
                </div>
                <input className="app-card_btn" type='submit' value="Valider" />
            </form>
        ) : isEdit.editcompanie === false ? (
            <div className="app-card" id={`${init_id_companie}_card`}>
                <div className="app-card-content">
                    <span>{isEdit.id_companie}</span>
                    <span>{isEdit.name}</span>
                    <span>{isEdit.headquarters}</span>
                    <span>{isEdit.email}</span>
                    <span>{isEdit.password}</span>
                </div>
                <div className="app-card-content-form">
                    <button className="app-card_btn" type="button" onClick={handleChangeCompanie}>Edit</button>
                    <form onSubmit={(e) => deleteCompanie(e, "companie", { id_companie: init_id_companie })}>
                        <input className="app-card_btn" type="button" value="Supprimer" onClick={(e) => deleteCompanie(e, "companie", {id_companie:init_id_companie})}/>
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