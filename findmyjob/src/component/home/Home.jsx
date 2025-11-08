import './Home.scss'

function Home() {

    return (
        <>
            <div className='app-home'>
                <div className='app-home-header'>
                    <div className='app-home-header-container'>
                        <h1 className='app-home-header-container_title'>FIND YOUR JOB</h1>
                        <span className='app-home-header-container_subtitle'>Plus de 90480 jobs vous attendent, trouvez celui qui vous correspond.</span>
                        <div className='app-home-header-container-redirect'>
                            <button className=' app-home-header-container-redirect-btn app-home-header-container-redirect-btn_job'>Trouver un job</button>
                            <button className='app-home-header-container-redirect-btn app-home-header-container-redirect-btn_companie'>Trouver une entreprise</button>
                            <button className='app-home-header-container-redirect-btn app-home-header-container-redirect-btn_offer'>Publier une offre</button>
                        </div>
                        <p className='app-home-header-container_paragraphe'>Votre profil interresse les recruteurs. Completer votre profil pour vous demarquer !</p>
                        <div>
                            <button className='app-home-header-container-redirect-btn app-home-header-container-redirect-btn_find'>Personaliser votre profil</button>
                        </div>
                    </div>
                </div>
                <div className='app-home-info'>
                    <div className='app-home-info-bloc'>
                        <h1 className='app-home-info-bloc_title'>Offres</h1>
                        <p className='app-home-info-bloc_number'>+1000</p>
                    </div>
                    <div className='app-home-info-bloc'>
                        <h1 className='app-home-info-bloc_title'>Candidatures</h1>
                        <p className='app-home-info-bloc_number'>+3500</p>
                    </div>
                    <div className='app-home-info-bloc'>
                        <h1 className='app-home-info-bloc_title'>Entreprises</h1>
                        <p className='app-home-info-bloc_number'>+9784</p>
                    </div>

                </div>
                <div className='app-home-body'>
                    <h1 className='app-home-body_title'>Trouver le job de vos rêves</h1>
                    <p className='app-home-body_subtitle'>Aller à la rencontre des entreprises. Découvre leur histoire et leur culture</p>
                
                    <div className='app-home-body-content'>
                        <div className='app-home-body-content-container'>
                            <img  className='app-home-body-content-container_imgresearch' src="/trouver.png" alt="trouver en toute simplicité" />
                            <div className='app-home-body-content-container-bloc'>
                                <h1 className='app-home-body-content-container-bloc_title'>La recherche sans effort</h1>
                                <p className='app-home-body-content-container-bloc-paragraphe'>
                                    Fini les recherches compliquées et les formulaires sans fin. Sur notre plateforme, trouver un emploi devient simple, rapide et agréable. Grâce à une interface intuitive et un moteur de recherche intelligent, vous accédez instantanément aux offres qui correspondent à vos compétences et à vos envies.
                                    Que vous soyez jeune diplômé, expérimenté ou en reconversion, notre site vous guide pas à pas. Postulez directement, suivez vos candidatures, et concentrez-vous sur ce qui compte : votre réussite professionnelle.
                                    Notre mission : rendre la recherche d’emploi accessible à tous, partout et à tout moment. Essayez dès maintenant et découvrez combien il est facile de décrocher le job fait pour vous.
                                    <span className='app-home-body-content-container-bloc-paragraphe_info'>👉 Commencez votre recherche dès aujourd’hui !</span>
                                </p>
                            </div>
                        </div>
                        <div className='app-home-body-content-container'>
                            <div className='app-home-body-content-container-bloc'>
                                <h1 className='app-home-body-content-container-bloc_title'>La confiance avant tout</h1>
                                <p className='app-home-body-content-container-bloc-paragraphe'>
                                    Ici, la confiance n’est pas un slogan, c’est une promesse. Chaque offre d’emploi est vérifiée, claire et détaillée : missions, salaire, localisation, contrat… vous savez exactement à quoi vous attendre avant de postuler.
                                    Nous mettons fin aux annonces floues et aux candidatures sans réponse. Sur notre plateforme, vous pouvez suivre en temps réel vos candidatures et communiquer directement avec les recruteurs.
                                    Notre engagement : créer une relation saine et transparente entre candidats et entreprises. Parce qu’un recrutement réussi repose sur la confiance mutuelle.
                                    Rejoignez une communauté où la clarté, la fiabilité et le respect sont au cœur de chaque échange.
                                    <span className='app-home-body-content-container-bloc-paragraphe_info'>👉 Inscrivez-vous et trouvez un emploi en toute confiance !</span>
                                </p>
                            </div>
                            <img  className='app-home-body-content-container_imgconfidence' src="/confiance.png" alt="trouver en toute simplicité" />
                        </div>
                        <div className='app-home-body-content-container'>
                            <img  className='app-home-body-content-container_imgresearch' src="/potentiel.png" alt="trouver en toute simplicité" />
                            <div className='app-home-body-content-container-bloc'>
                                <h1 className='app-home-body-content-container-bloc_title'>Révélez votre potentiel</h1>
                                <p className='app-home-body-content-container-bloc-paragraphe'>
                                    Trouver un emploi, c’est plus qu’une recherche : c’est un accompagnement personnalisé vers votre avenir. Sur notre plateforme, vous n’êtes jamais seul.
                                    Profitez d’outils exclusifs : création de CV optimisé, conseils de pros, matching intelligent… Nous vous aidons à mettre en valeur vos atouts et à postuler avec impact.
                                    Chaque profil mérite d’être remarqué, chaque talent doit être reconnu. Grâce à notre technologie et à notre expertise, nous transformons vos ambitions en opportunités concrètes.
                                    Parce que votre succès est aussi le nôtre, nous vous accompagnons jusqu’à la signature du contrat.
                                    <span className='app-home-body-content-container-bloc-paragraphe_info'>👉 Créez votre profil dès maintenant et donnez vie à vos ambitions !</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home