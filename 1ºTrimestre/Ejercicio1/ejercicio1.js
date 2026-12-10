let form = document.getElementsByTagName('form');
let pokeCont = document.getElementsByClassName('pokemon-container');
let img = document.getElementsByTagName('img');
let div = document.getElementsByTagName('div');


const getData = async (url) => {
    try {
        const response = await fetch('url');
        if (response.ok) {
            const jsonResponse = await response.json();
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
    }
}

const getPokemon = async (event) => {
    event.preventDefault();
    let searchTerm = document.getElementsByName('search_term')[0].value;
    let name = parseInt(document.getElementsByName('name')[0].value);

    const response = await getData(`https://pokeapi.co/api/v2/${searchTerm}`);

    let frontDefault = response.items[name].front_default;
    let backDefault = response.items[name].back_default;
    let frontShiny = response.items[name].front_shiny;
    let backShiny = response.items[name].back_shiny;

    pokemon = {
        front_default: frontDefault,
        backDefault: backDefault,
        front_shiny: frontShiny,
        back_shiny: backShiny
    }

    window.localStorage.setItem('name', JSON.stringify('pokemon'));
}

form[0].addEventListener('submit', getPokemon);