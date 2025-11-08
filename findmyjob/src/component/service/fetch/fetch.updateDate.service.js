export async function updateData(e, data, table, id, route) {
  if(e !== null && e !== undefined){e.preventDefault();}
  try {
    const reponse = await fetch("http://localhost:3000/" + route, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({data, table, id}),
    });

    if (!reponse.ok) throw new Error(`Erreur HTTP : ${reponse.status}`);
    console.log("Envoi des données avec succès !")
    
  } catch (erreur) {
    console.error("Erreur :", erreur);
  }
}

