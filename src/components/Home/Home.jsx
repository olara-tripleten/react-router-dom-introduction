import { useContext } from "react";
import { pokemonContext } from "../../context/PokemonContext";
import PokemonList from "../PokemonList/PokemonList";
import "./Home.css";
const Home = () => {
  const { pokemonList } = useContext(pokemonContext);
  return (
    <>
      <div className="home">
        <img
          src="https://plus.unsplash.com/premium_photo-1700595208280-f1242f2dc67e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="home__banner"
        />
        <h2 className="home__title">I'm the homepage</h2>
        <PokemonList pokemons={pokemonList} />
      </div>
    </>
  );
};

export default Home;
