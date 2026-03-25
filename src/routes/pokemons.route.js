import  express from "express";
import { pokemonId, pokemonList, createPokemon, changePokemon, sellPokemon } from "../controllers/pokemons.controller.js";
import { getPokemonId } from "../models/pokemons.model.js";
const router = express.Router();

router.get("/liste", pokemonList);
router.get("/:idPokemon", pokemonId);
router.post("/", createPokemon);
router.put("/:id", changePokemon);
router.delete("/:id", sellPokemon);

export default router;