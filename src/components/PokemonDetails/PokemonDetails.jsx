import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { pokemonContext } from "../../context/PokemonContext";
import { getPokemonDetails } from "../../utils/pokeApi";

const PokemonDetails = () => {
  const [currentPokemonDetails, setCurrentPokemonDetails] = useState();
  const { pokemonList } = useContext(pokemonContext);
  const params = useParams();
  const currentPokemon = pokemonList.find(
    (pokemon) => pokemon.name === params.name,
  );
  useEffect(() => {
    if (!currentPokemon) return;
    getPokemonDetails(currentPokemon.url).then((details) =>
      setCurrentPokemonDetails(details),
    );
  }, [pokemonList]);
  if (!currentPokemonDetails) return <p>Loading..</p>;
  return (
    <div>
      <img src={currentPokemonDetails.sprites.front_default} alt="" />
      <h1>This is the details for {currentPokemonDetails.name}</h1>
      <ul></ul>
    </div>
  );
};

export default PokemonDetails;
