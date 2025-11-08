import bcrypt from "bcrypt";
const saltRounds = 12; // self de hash

async function hashPassword(plainPassword) {
  try {
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);
    console.log("Mot de passe haché :", hashedPassword);
    return hashedPassword;
  } catch (error) {
    console.error("Erreur lors du hachage du mot de passe :", error);
    throw error;
  }
}

async function verifyPassword(plainPassword, hashedPassword) {
  try {
    const match = await bcrypt.compare(plainPassword, hashedPassword);
    if (match) {
      console.log("Mot de passe valide");
      return true;
    } else {
      console.log("Mot de passe invalide");
      return false;
    }
  } catch (error) {
    console.error(
      "Erreur lors de la vérification du mot de passe dans hash:",
      error
    );
    throw error;
  }
}

export { hashPassword, verifyPassword };
