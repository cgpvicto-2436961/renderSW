import { json } from "express";
import { getPokemonId, getPokemonList, ajoutPokemon, updatePokemon, deletePokemon } from "../models/pokemons.model.js";

export const Salut = (req, res) => {


}
export const pokemonId = async (req, res) => {

try {
const pokemon = await getPokemonId(req.params.idPokemon);

if (!pokemon) {
 return res.status(404).send({"erreur" : "Aucune pokemon ont ete trouvee"});
}

res.send(pokemon)

}
catch(erreur) {
console.log('Erreur : ', erreur);
        res.status(500)
       return res.send({
            "message": "Erreur lors de la récupération du pokemon avec l'id " + req.params.idPokemon
        });
};

}

/*export const pokemonList = async(req, res) => {

     pokemonPage = req.query.page;
 pokemonType = req.query.type

if (!pokemonPage) {
 pokemonPage = 1;
}

if (!pokemonType) {
pokemonType = "";
}
try {
const [listePokemon] = await getPokemonList(pokemonType, pokemonPage);
const pokemonCount = listePokemon
const pageTotal = Math.ceil(pokemonCount / pokemonPage);
res.status(200).json(listePokemon);
}
catch(erreur) {
console.log('Erreur : ', erreur);
        res.status(500)
       return res.send({
            "message": "Erreur lors de la récupération du pokemon avec l'id " + req.params.idPokemon
        });
};



}*/

export const pokemonList = async (req, res) => {
  try {
    const pageRaw = Number(req.query.page);
    const page = Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : 1;

    let type = req.query.type ? String(req.query.type).trim() : "";
    type = type.replace(/^"|"$/g, "").replace(/^'|'$/g, ""); // enlève guillemets si jamais

    const filters = { page, type };

    const result = await getPokemonList(filters);
    return res.status(200).json(result);
  } catch (erreur) {
    console.log("Erreur SQL:", erreur.code, erreur.sqlMessage);
    return res.status(500).json({ erreur: "Echec lors de la récupération de la liste des pokemons" });
  }
};



export const salutationsAfficher = async (req, res) => {

    

        try {
        // Appel à la fonction getProfesseur dans le modèle
        const salutation = await getsalutations(req.params.id);

        if (salutation == null) {
          return  res.status(400).send(JSON.stringify({"message" : "Aucune salutations ont ete trouve"}))
        }

        // OK - on retourne l'objet professeur
        res.send(salutation);

    } catch (erreur) {
        // S'il y a eu une erreur au niveau de la requête, on retourne un erreur 500 car 
        //  c'est du serveur que provient l'erreur.
        console.log('Erreur : ', erreur);
        res.status(500)
        res.send({
            message: "Erreur lors de la récupération de la salutation avec l'id " + req.params.id
        });
    };
}



export const createPokemon = async (req, res) => {
    if (!req.body) {
        return res.status(400).send("pas de corps")
    }

const {nom, type_primaire, type_secondaire, pv, attaque, defense} = req.body;

const requiredFields = ["nom", "type_primaire", "type_secondaire", "pv", "attaque", "defense"];

const missingFields = requiredFields.filter((field) => { const value = req.body?.[field]

// manquant si undefined/null ou string vide
    if (value === undefined || value === null) return true;
    if (typeof value === "string" && value.trim() === "") return true;
    return false;

});

  if (missingFields.length > 0) {
    return res.status(400).json({
      erreur: "Champs manquants",
      champsManquants: missingFields
    });
  }
 try {
    await ajoutPokemon(nom, type_primaire, type_secondaire, pv, attaque, defense);
    return res.status(201).json({ message: "Pokemon " + nom  +" ajouté" });
  } catch (erreur) {
    console.log("Erreur SQL:", erreur.code, erreur.sqlMessage);
    return res.status(500).json({ erreur: "Echec lors de l'ajout du pokemon" });
  }
//res.status(201).send(JSON.stringify({"message": "pokemon", "salutation"}));

};

export const changePokemon = async (req, res) => {
    if (!req.body) {
        return res.status(400).send("pas de corps")
    }
    const id = req.params.id

const {nom, type_primaire, type_secondaire, pv, attaque, defense} = req.body;

const requiredFields = ["nom", "type_primaire", "type_secondaire", "pv", "attaque", "defense"];

const missingFields = requiredFields.filter((field) => { const value = req.body?.[field]

// manquant si undefined/null ou string vide
    if (value === undefined || value === null) return true;
    if (typeof value === "string" && value.trim() === "") return true;
    return false;

});

  if (missingFields.length > 0) {
    return res.status(400).json({
      erreur: "Champs manquants",
      champsManquants: missingFields
    });
  }
  if (id === undefined) {
    return res.status(400).json({
      erreur: "Id non specifier"
    });
  }
 try {
   const pokemon =  await updatePokemon(nom, type_primaire, type_secondaire, pv, attaque, defense, id);
   if (pokemon.affectedRows === 0 ) {
    return res.status(404).json({
      "erreur": "Le id [" + id + "] est introuvable"
    });

   }
    return res.status(201).json({ message: "Pokemon " + nom  +" change" });
  } catch (erreur) {
    console.log("Erreur SQL:", erreur.code, erreur.sqlMessage);
    return res.status(500).json({ erreur: "Echec lors de l'ajout du pokemon" });
  }
//res.status(201).send(JSON.stringify({"message": "pokemon", "salutation"}));

};
    
    
export const sellPokemon = async (req, res) => {

try {
const pokemon = await deletePokemon(req.params.id);

if (!pokemon || pokemon.affectedRows === 0) {
 return res.status(404).send({"erreur" : "Aucune pokemon ont ete trouvee"});
}
res.status(201).json({"Message" : "Le pokemon avec le id " + req.params.id + " a ete sold :("});

}
catch(erreur) {
console.log('Erreur : ', erreur);
        res.status(500)
       return res.send({
            "message": "Erreur lors de la récupération du pokemon avec l'id " + req.params.idPokemon
        });
};

}
