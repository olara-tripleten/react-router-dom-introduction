import React from "react";
import Pokemon from "../Pokemon/Pokemon";
import "./PokemonList.css";
const PokemonList = ({ pokemons }) => {
  return (
    <ul className="pokemon-list">
      {pokemons.map((pokemon) => {
        return <Pokemon key={pokemon.url} pokemon={pokemon} />;
      })}
    </ul>
  );
};

export default PokemonList;
