import { useState } from 'react'
import { updateData } from '../../../service/fetch/fetch.updateDate.service'
import { deleteDate } from '../../../service/fetch/fetch.deleteData.service'
import './Card.scss'

function Card({init_id_apply, init_id_advertissement, init_id_users}) {
    const [isEdit, setIdEdit] = useState({
        editapply: false,
        id_apply: init_id_apply,
        id_advertissement: init_id_advertissement,
        id_users: init_id_users,
    })

    const handleChangeData = (e) => {
        const { name, value } = e.target;
        setIdEdit((prev) => ({...prev, [name]: value}))
    }

    const handleChangeapply = () => {
        setIdEdit({...isEdit, editapply: !isEdit.editapply});
    };

    const updateapply = async (e, table, id) => {

        const data = {
            id_advertissement: isEdit.id_advertissement,
            id_users: isEdit.id_users,
        }

        handleChangeapply();
        await updateData(e, data, table, id, "updateData")
    }

    const deleteapply = async (e, table, id) => {
        setIdEdit(prev => ({ ...prev, editapply: null }));
        await deleteDate(null, table, id, "deleteData")
    }

 return (
    <>    
        {isEdit.editapply === true ? (
            <form onSubmit={(e) => updateapply(e, "apply", { id_apply: init_id_apply })} className="app-card">
                <div className="app-card-content">
                    <input value={isEdit.id_advertissement} name="name" onChange={handleChangeData} className="app-card-content_input" placeholder='id_advertissement' />
                    <input value={isEdit.id_users} name="headquarters" onChange={handleChangeData} className="app-card-content_input" placeholder='id_users' />
                </div>
                <input className="app-card_btn" type='submit' value="Valider" />
            </form>
        ) : isEdit.editapply === false ? (
            <div className="app-card" id={`${init_id_apply}_card`}>
                <div className="app-card-content">
                    <span>{isEdit.id_advertissement}</span>
                    <span>{isEdit.id_users}</span>
                </div>
                <div className="app-card-content-form">
                    <button className="app-card_btn" type="button" onClick={handleChangeapply}>Edit</button>
                    <form onSubmit={(e) => deleteapply(e, "apply", { id_apply: init_id_apply })}>
                        <input className="app-card_btn" type="button" value="Supprimer" onClick={(e) => deleteapply(e, "apply", {id_apply:init_id_apply})}/>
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