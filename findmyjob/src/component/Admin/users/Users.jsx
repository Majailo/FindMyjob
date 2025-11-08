import { useEffect, useState } from 'react';
import { getData } from '../../service/fetch/fetch.getData.service'
import { addData } from '../../service/fetch/fetch.addData.service'
import Card from './card/Card';
import './Users.scss'

function Users() {
    const [data, setData] = useState([]);
    const [show, setShow] = useState({showUsers: false,});
    const [table, setTable] = useState ({
        user_name: '', user_surname: '', user_email: '', user_password: '', user_phone: '', user_address: '', user_birth: ''
    })

    useEffect(() => {
        (async () => {
            const addr = await getData(null, "users", "getData");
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
            <h1>Table USERS</h1>
            <form onSubmit={(e) => addDataBase(e, 'users', {name: table.user_name, surname: table.user_surname, email: table.user_email, password: table.user_password, phone: table.user_phone, address: table.user_address})} className="app-users-form">
            <div className="app-users-form-container">
                <label htmlFor="name">Prénom</label>
                <input className="app-users-form-container_input" value={table.user_name} onChange={handleChange} type="text" name="user_name" />
                <label htmlFor="surname">Nom</label>
                <input className="app-users-form-container_input" value={table.user_surname} onChange={handleChange} type="text" name="user_surname" />
                <label htmlFor="email">E-mail</label>
                <input className="app-users-form-container_input" value={table.user_email} onChange={handleChange} type="email" name="user_email" />
                <label htmlFor="password">Mot de passe</label>
                <input className="app-users-form-container_input" value={table.user_password} onChange={handleChange} type="password" name="user_password" />
                <input type="submit" value="Ajouter un utiisateur" />
            </div>
            <div className="app-users-form-container">
                <label htmlFor="phone">Téléphone</label>
                <input className="app-users-form-container_input" value={table.user_phone} onChange={handleChange} type="phone" name="user_phone" />
                <label htmlFor="address">Adresse</label>
                <input className="app-users-form-container_input" value={table.user_address} onChange={handleChange} type="text" name="user_address" />
                <label htmlFor="birth">Date de naissance</label>
                <input className="app-users-form-container_input" value={table.user_birth} onChange={handleChange} type="date" name="user_birth" />
            </div>
            </form>

        <ul className={show.showUsers ? "app-users_show" : "app-users_hidden"}>
            {data.map((val) => (
            <li key={val["id_users"]}>
                <Card
                init_id_user={val["id_users"]}
                init_name={val["name"]}
                init_surname={val["surname"]}
                init_email={val["email"]}
                init_address={val["address"]}
                init_password={val["password"]}
                init_phone={val["phone"]}
                init_birth={val["birth"]}
                />
            </li>
            ))}
        </ul>
        <div className="app-users">
            {show.showUsers ? (
            <button
                className="app-users_option"
                onClick={() => toggleShow({ ...data, showUsers: !show.showUsers })}
            >
                Afficher moins
            </button>
            ) : (
            <button
                className="app-users_option"
                onClick={() => toggleShow({ ...data, showUsers: !show.showUsers })}
            >
                Afficher plus
            </button>
            )}
        </div>
        </>
    );
}

export default Users