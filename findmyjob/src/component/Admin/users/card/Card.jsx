import { useState } from 'react'
import { updateData } from '../../../service/fetch/fetch.updateDate.service'
import { deleteDate } from '../../../service/fetch/fetch.deleteData.service'
import './Card.scss'

function Card({init_id_user, init_name, init_surname, init_email, init_password, init_phone, init_address, init_birth}) {
    const [isEdit, setIdEdit] = useState({
        editUser: false,
        id_users: init_id_user,
        name: init_name,
        surname: init_surname,
        email: init_email,
        password: init_password,
        phone: init_phone,
        address: init_address,
        birth: init_birth,
    })

    const handleChangeData = (e) => {
        const { name, value } = e.target;
        setIdEdit((prev) => ({...prev, [name]: value}))
    }

    const handleChangeUser = () => {
        setIdEdit({...isEdit, editUser: !isEdit.editUser});
    };

    const updateUsers = async (e, table, id) => {

        const data = {
            name: isEdit.name,
            surname: isEdit.surname,
            email: isEdit.email,
            password: isEdit.password,
            phone: isEdit.phone,
            address: isEdit.address,
            birth: isEdit.birth,
        }

        handleChangeUser();
        await updateData(e, data, table, id, "updateData")
    }

    const deleteUsers = async (e, table, id) => {
        setIdEdit(prev => ({ ...prev, editUser: null }));
        await deleteDate(null, table, id, "deleteData")
    }

 return (
    <>    
        {isEdit.editUser === true ? (
            <form onSubmit={(e) => updateUsers(e, "users", { id_users: init_id_user })} className="app-card">
            <div className="app-card-content">
                <input value={isEdit.name} name="name" onChange={handleChangeData} className="app-card-content_input" placeholder='Prénom' />
                <input value={isEdit.surname} name="surname" onChange={handleChangeData} className="app-card-content_input" placeholder='Nom' />
                <input value={isEdit.email} name="email" onChange={handleChangeData} className="app-card-content_input" placeholder='email' />
                <input value={isEdit.password} name="password" onChange={handleChangeData} className="app-card-content_input" placeholder='mdp' />
                <input value={isEdit.phone} name="phone" onChange={handleChangeData} className="app-card-content_input" placeholder='tel' />
                <input value={isEdit.address} name="address" onChange={handleChangeData} className="app-card-content_input" placeholder='adresse' />
                <input value={isEdit.birth} name="birth" onChange={handleChangeData} className="app-card-content_input" placeholder='date de naissance' />
            </div>
            <input className="app-card_btn" type='submit' value="Valider" />
            </form>
        ) : isEdit.editUser === false ? (
            <div className="app-card" id={`${init_id_user}_card`}>
            <div className="app-card-content">
                <span>{isEdit.name}</span>
                <span>{isEdit.surname}</span>
                <span>{isEdit.email}</span>
                <span>{isEdit.password}</span>
                <span>{isEdit.phone}</span>
                <span>{isEdit.address}</span>
                <span>{isEdit.birth}</span>
            </div>
            <div className="app-card-content-form">
                <button className="app-card_btn" type="button" onClick={handleChangeUser}>Edit</button>
                <form onSubmit={(e) => deleteUsers(e, "users", { id_users: init_id_user })}>
                <input className="app-card_btn" type="button" value="Supprimer" onClick={(e) => deleteUsers(e, "users", {id_users:init_id_user})}/>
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