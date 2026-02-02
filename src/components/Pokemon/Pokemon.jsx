import React from "react";
import "./Pokemon.css";
import { useNavigate } from "react-router-dom";
const Pokemon = ({ pokemon }) => {
  // Instantiate the useNavigate hook
  const navigate = useNavigate();

  function navigateToDetails() {
    // use the navigate to actually navigate to other pages
    // in your react application
    navigate(`/details/${pokemon.name}`);
  }
  return (
    <li className="pokemon">
      <h2 className="pokemon__title">{pokemon.name}</h2>
      <button onClick={navigateToDetails} className="pokemon__details-button">
        Details
      </button>
    </li>
  );
};

export default Pokemon;
