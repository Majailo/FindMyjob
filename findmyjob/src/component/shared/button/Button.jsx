import "./Button.scss";

// Utilisation du composant.
// <Button width={<Taille en PX>} <= Largeur du bouton en PX
//         height={<Taille en PX} <= Hauteur du bouton en PX
//         bold={true/false} <= true = texte en gras / false = text normal
//         size={<Taille en PX>} <= Taille du texte
//         color={<Couleur sous n'importe quelle forme>} <= Couleur du texte. Formes : #000000, black ...
//         border=[<Taille en PX>, <Couleur sous n'importe quelle forme>] <= Epaisseur de la bordure + couleur sous forme de tableau
//         border={'none'} <= Deuxième variante sans tableau pour supprimer les bordures
//         radius={<Taille en PX>} <= Intensité des coins arrondis
//         lib={<Nom du bouton>}
//         pointer={true/false} <= true = le curseur prend un style clicker / false = le curseur est normal
//    />

function Button({
  lib = "",
  className = "",
  width = 120,
  height = 36,
  bold = false,
  size = 16,
  color = "white",
  border = "none",
  radius = 8,
  pointer = true,
  onClick
}) {
  const weight = bold ? "bold" : "normal";
  const borderStyle =
    border === "none" ? "none" : `${border[0]}px solid ${border[1]}`;
  const widthStyle =
    width === "max-content" ||
    width === "min-content" ||
    width === "auto" ||
    width === "fit-content"
      ? width
      : `${width}px`;
  const heightStyle =
    height === "max-content" ||
    height === "min-content" ||
    height === "fit-content" ||
    height === "auto"
      ? height
      : `${height}px`;

  const pointerStyle = pointer ? 'pointer' : 'none';

  return (
    <>
      <button
        onClick={onClick}
        className={`extranet-button ${className}`}
        style={{
          width: widthStyle,
          height: heightStyle,
          fontWeight: `${weight}`,
          fontSize: `${size}px`,
          color: `${color}`,
          border: `${borderStyle}`,
          borderRadius: `${radius}px`,
          cursor: `${pointerStyle}`,
        }}
      >
        {lib}
      </button>
    </>
  );
}

export default Button;
