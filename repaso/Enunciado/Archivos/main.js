const getData = async (url) => {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const jsonResponse = await response.json();
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
    }
}

const getPokemon = async () => {

    let data = await getData('https://pokeapi.co/api/v2/pokemon');

    const pokemons = await Promise.all(
        data.results[0].map(async (pokemon) => {
            let pokemonData = await getData(pokemon.url);
            return {
                name: pokemonData.name,
                front_default: pokemonData.sprites.front_default,
                back_default: pokemonData.sprites.back_default,
                back_shiny: pokemonData.sprites.back_shiny,
                front_shiny: pokemonData.sprites.front_shiny

            };
        }));
}

getPokemon();