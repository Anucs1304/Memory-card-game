export default async function fetchPokemon(limit = 12) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
  const data = await res.json();

  const detailed = await Promise.all(
    data.results.map(async (pokemon) => {
      const details = await fetch(pokemon.url).then((r) => r.json());
      return {
        id: details.id,
        name: details.name,
        img: details.sprites.front_default,
      };
    })
  );

  return detailed;
}
