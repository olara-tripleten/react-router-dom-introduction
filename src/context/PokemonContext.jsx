import { createContext, useState, useEffect } from "react";
import { getPokemonList } from "../utils/pokeApi";

export const pokemonContext = createContext();

const PokemonContext = ({ children }) => {
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    // First time that the app renders:
    getPokemonList().then((data) => {
      setPokemonList(data.results);
    });
  }, []);
  return (
    <pokemonContext.Provider value={{ pokemonList }}>
      {children}
    </pokemonContext.Provider>
  );
};

export default PokemonContext;
