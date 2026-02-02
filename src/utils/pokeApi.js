export function getPokemonList() {
  return fetch("https://pokeapi.co/api/v2/pokemon/").then((res) => {
    if (!res.ok) {
      throw new Error("Something went wrong", res.status);
    }
    return res.json();
  });
}

export function getPokemonDetails(url) {
  console.log(url);
  return fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error("Something went wrong", res.status);
    }
    return res.json();
  });
}
