import pool from "../config/db_pg.js";


const getPokemonId = async (id) => {

    const requete = `SELECT * FROM pokemon WHERE id = $1`;
    const params = [id];

    try {
        const resultats = await pool.query(requete, params);
        console.log(resultats);
        return resultats.rows[0] || null;
    } catch (erreur) {
        console.log(`Erreur, code: ${erreur.code} : 
                    ${erreur.message}`);
        throw erreur;
    }
};

/*const getPokemonList = async(filters) => {

    const requete = `SELECT * FROM pokemon WHERE 1=1  LIMIT 25 OFFSET ?`;
    const params = [filters];

    try {
        const [resultats] = await pool.query(requete, params);
        return resultats;
    } catch (erreur) {
        console.log(`Erreur, code: ${erreur.code} : 
                    ${erreur.message}`);
        throw erreur;
    }
}*/

const LIMIT = 25;

export const getPokemonList = async ({ page, type }) => {
  const offset = (page - 1) * LIMIT;

  let countResult;
  let pokemonsResult;

  if (type !== "") {
    countResult = await pool.query(
      "SELECT COUNT(*) AS total FROM pokemon WHERE LOWER(type_primaire) = LOWER($1)",
      [type]
    );

    pokemonsResult = await pool.query(
      "SELECT * FROM pokemon WHERE LOWER(type_primaire) = LOWER($1) LIMIT $2 OFFSET $3",
      [type, LIMIT, offset]
    );
  } else {
    countResult = await pool.query(
      "SELECT COUNT(*) AS total FROM pokemon"
    );

    pokemonsResult = await pool.query(
      "SELECT * FROM pokemon LIMIT $1 OFFSET $2",
      [LIMIT, offset]
    );
  }

  const nombrePokemonTotal = Number(countResult.rows[0].total);
  const totalPage = Math.max(1, Math.ceil(nombrePokemonTotal / LIMIT));

  return {
    pokemons: pokemonsResult.rows,
    type,
    nombrePokemonTotal,
    page,
    totalPage
  };
};


 const ajoutPokemon = async (nom, type_primaire, type_secondaire, pv, attaque, defense) => {

    const requete = `INSERT INTO pokemon (nom, type_primaire, type_secondaire, pv, attaque, defense) VALUES ($1, $2, $3, $4, $5, $6)`;

    const params = [nom, type_primaire, type_secondaire, pv, attaque, defense];

    try {
const resultats = await pool.query(requete, params);
return resultats.rows;
    }
catch (erreur) {
        console.log(`Erreur, code: ${erreur.code} : 
                    ${erreur.message}`);
        throw erreur;
    }
 };

 const updatePokemon = async (nom, type_primaire, type_secondaire, pv, attaque, defense, id) => {

    const requete = `Update pokemon SET  nom = $1, type_primaire = $2, type_secondaire = $3, pv = $4, attaque = $5, defense = $6 WHERE id = $7 `;

    const params = [nom, type_primaire, type_secondaire, pv, attaque, defense, id];

    try {
const resultats = await pool.query(requete, params);
return true;
    }
catch (erreur) {
        console.log(`Erreur, code: ${erreur.code} : 
                    ${erreur.message}`);
        throw erreur;
    }
 };

const deletePokemon = async (id) => {

const requete = `Delete FROM pokemon WHERE id = $1`;

    const params = [id];

    try {
const resultats = await pool.query(requete, params);
return resultats;
    }
catch (erreur) {
        console.log(`Erreur, code: ${erreur.code} : 
                    ${erreur.message}`);
        throw erreur;
    }


}


export { 
    getPokemonId,
    ajoutPokemon,
    deletePokemon,
    updatePokemon
};