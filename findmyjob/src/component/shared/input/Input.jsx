import './Input.scss'

// Utilisation du composant.
// <Input width={<Taille en PX>} <= Largeur du bouton en PX
//         height={<Taille en PX} <= Hauteur du bouton en PX
//         bold={true/false} <= true = texte en gras / false = text normal
//         size={<Taille en PX>} <= Taille du texte
//         color="<Couleur sous n'importe quelle forme>" <= Couleur du texte. Formes : #000000, black ...
//         border=[<Taille en PX>, <Couleur sous n'importe quelle forme>] <= Epaisseur de la bordure + couleur sous forme de tableau
//         border={'none'} <= Deuxième variante sans tableau pour supprimer les bordures
//         radius={<Taille en PX>} <= Intensité des coins arondis
//         value{<Nom du libellé>} <= Donner un nom à l'input
//         type={<Type>} <= Permet de typer le bouton : submit, text, email, password ...
//    />

function Input({value='', type='submit', className='', width=120, height=36, bold=false, size=16, color="white", border="none", radius=8, pointer=true, onClick}) {

    const weight = bold ? 'bold' : 'normal';
    const borderStyle = border === 'none' ? 'none' : `${border[0]}px solid ${border[1]}`
    const widthStyle = (width === 'max-content') || (width === 'min-content') || (width === 'auto') || (width === 'fit-content') ? width : `${width}px`
    const heightStyle = (height === 'max-content') || (height === 'min-content') || (height === 'fit-content') || (height === 'auto') ? height : `${height}px` 

    return (
        <>
            <input className={`extranet-button ${className}`} type={type} value={value} onClick={onClick} style={{
                width: widthStyle,
                height: heightStyle,
                fontWeight: `${weight}`,
                fontSize: `${size}px`, 
                color: `${color}`,
                border: `${borderStyle}`,
                borderRadius: `${radius}px`,
                cursor: `${pointer}`
            }} />
        </>
    )
}

export default Input
