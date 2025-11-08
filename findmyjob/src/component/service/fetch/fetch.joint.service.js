export async function jointTable(e, current_table, target_table, dict_id_current_target, column, route) {
  if(e !== null && e !== undefined){e.preventDefault();}
  try {
    const reponse = await fetch("http://localhost:3000/" + route, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({current_table, target_table, dict_id_current_target, column}),
    });

    if (!reponse.ok) throw new Error(`Erreur HTTP : ${reponse.status}`);

    const resultat = await reponse.json();
    
    return resultat["rows"];
    
  } catch (erreur) {
    console.error("Erreur :", erreur);
  }
}

