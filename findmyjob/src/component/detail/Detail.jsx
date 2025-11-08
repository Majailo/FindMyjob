import { useEffect } from 'react'
import Button from '../shared/button/Button'
import './Detail.scss'
import { jointTable } from "../service/fetch/fetch.joint.service";
import { getData } from '../service/fetch/fetch.getData.service';

function Detail() {

    useEffect(() => {
        (async () => {
            const url = window.location.href;
            const id = url.charAt(url.length -1);
            console.log(id);
            const res = getData(null, "detail", "getdata");
            const result = await jointTable(null, "detail", "advertissement", {id_advertissement: id, id_detail: res["id_detail"]}, false, "jointTable")    
            console.log(result)
        })();
    }, []);

    return (
        <>
            <div className='app-detail-nav'></div>
            <div className="app-detail-header">
                <div className="app-detail-header_title">Retour aux offres</div>
            </div>
            <div className="app-detail">
                <div className="app-detail-content">
                    <div className="app-detail-content-offer">
                        <div  className="app-detail-content-offer-frame">
                            <Button width={'max-content'} height={30} border={'none'} radius={8} lib={'Poste à pourvoir'} size={14} />
                            <div className="app-detail-content-offer-frame-bloc">
                                <div className="app-detail-content-offer-frame-bloc_img"></div>
                                <div className="app-detail-content-offer-frame-bloc-info">
                                    <div className="app-detail-content-offer-frame-bloc-info-line">
                                        <h1 className="app-detail-content-offer-frame-bloc-info-line_title">Senior product designer</h1>
                                        <p>Tech Vision</p>
                                    </div>
                                    <p>Paris € 50-65K CDI Il y a 2 jours</p>
                                </div>
                            </div>
                            <div className="app-detail-content-offer-frame-tag">
                                <span className="app-detail-content-offer-frame-tag_content">React</span>
                                <span className="app-detail-content-offer-frame-tag_content">Angular</span>
                                <span className="app-detail-content-offer-frame-tag_content">.Net</span>
                                <span className="app-detail-content-offer-frame-tag_content">Python</span>
                                <span className="app-detail-content-offer-frame-tag_content">Git</span>
                                <span className="app-detail-content-offer-frame-tag_content">Jenkins</span>
                            </div>
                            <div className="app-detail-content-offer-frame-redirect">
                                <Button width={'max-content'} height={30} radius={8} lib={'Postuler maintenant'} border={'none'} size={12} />
                                <button className="app-detail-content-offer-frame-redirect_save">Sauvegarder</button>
                                <button className="app-detail-content-offer-frame-redirect_save">partager</button>
                            </div>
                        </div>
                    </div>
                    <div className="app-detail-content-offer">
                        <div className="app-detail-content-offer-frame">
                            <h1 className="app-detail-content-offer-frame_title">Description du poste</h1>
                            <p className="app-detail-content-offer-frame_paragraphe">Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, consequatur atque recusandae sapiente consequuntur tempore ducimus laborum non maxime qui aliquid iste distinctio voluptas ipsa ipsam alias dolores laboriosam reiciendis.</p>
                        </div>
                    </div>
                    <div className="app-detail-content-offer">
                        <div className="app-detail-content-offer-frame">
                            <h1 className="app-detail-content-offer-frame_title">Vos missions</h1>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                            <p className="app-detail-content-offer-frame_avantage">Check Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo illum autem nam?</p>
                        </div>
                    </div>
                    <div className="app-detail-content-offer">
                        <div className="app-detail-content-offer-frame">
                            <h1 className="app-detail-content-offer-frame_title">Avantages</h1>
                            <ul className="app-detail-content-offer-frame-container">
                                <li className="app-detail-content-offer-frame-container_tag">Mutuelle d'entreprise premium</li>
                                <li className="app-detail-content-offer-frame-container_tag">Forfait mobilité durable</li>
                                <li className="app-detail-content-offer-frame-container_tag">Budget formation anuelle</li>
                                <li className="app-detail-content-offer-frame-container_tag">Programme de mentorat</li>
                                <li className="app-detail-content-offer-frame-container_tag">Tickets restaurant (15€/jour)</li>
                                <li className="app-detail-content-offer-frame-container_tag">MacBook Pro + équipements au choix</li>
                                <li className="app-detail-content-offer-frame-container_tag">25 jours de congés + 12 RTT</li>
                                <li className="app-detail-content-offer-frame-container_tag">Team buildings trimestriels</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className='app-detail-about'>
                    <div className='app-detail-about-container'>
                        <div className='app-detail-about-container-bloc'>
                            <h1 className='app-detail-about-container-bloc_title'>A propos de TechVision</h1>
                            <p className='app-detail-about-container-bloc_paragraphe'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam adipisci, deserunt magnam quae impedit mollitia voluptatem quisquam reiciendis ad quas eaque, dignissimos autem corporis voluptatibus sint?</p>
                            <div className='app-detail-about-container-bloc-detail'>
                                <div className='app-detail-about-container-bloc-detail-info'>
                                    <div className='app-detail-about-container-bloc-detail-info_logo'></div>
                                    <div className='app-detail-about-container-bloc-detail-text'>
                                        <span className='app-detail-about-container-bloc-detail-text_title'>Secteur</span>
                                        <span className='app-detail-about-container-bloc-detail-text_content'>Technologie</span>
                                    </div>
                                </div>
                                <div className='app-detail-about-container-bloc-detail-info'>
                                    <div className='app-detail-about-container-bloc-detail-info_logo'></div>
                                    <div className='app-detail-about-container-bloc-detail-text'>
                                        <span className='app-detail-about-container-bloc-detail-text_title'>Taille de l'équipe</span>
                                        <span className='app-detail-about-container-bloc-detail-text_content'>80 - 120 employés</span>
                                    </div>
                                </div>
                                <div className='app-detail-about-container-bloc-detail-info'>
                                    <div className='app-detail-about-container-bloc-detail-info_logo'></div>
                                    <div className='app-detail-about-container-bloc-detail-text'>
                                        <span className='app-detail-about-container-bloc-detail-text_title'>Date de publication</span>
                                        <span className='app-detail-about-container-bloc-detail-text_content'>Il y a 2 jours</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='app-detail-about-container-application'>
                            <div className='app-detail-about-container-application-content'>
                                <p className='app-detail-about-container-application-content_title'>42 candidatures reçues</p>
                                <p>Postulez rapidement !</p>   
                            </div>
                            <Button className='app-detail-about-container-application_btn' lib='Postuler maintenant' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Detail