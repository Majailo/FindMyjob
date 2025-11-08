import Check from '../svg/Check'
import './Notif.scss'

function Notif({ message }) {
    return (
        <>
            <div className='app-notif'>
                <div className="app-notif-check">
                    <Check />
                </div>
                <div className='app-notif-container'>
                    <h1>Success</h1>
                    <p>{ message }</p>
                </div>
            </div>
        </>
    )
}

export default Notif