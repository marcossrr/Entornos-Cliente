let form = document.getElementsByTagName('form');
let input = document.getElementsByTagName('input');
let caption = document.getElementsByClassName('caption')

const getData = async (searchTerm) => {
    try {
        const response = await fetch(`https://swapi.dev/api/people/${searchTerm}`);
        if (response.ok) {
            const jsonResponse = await response.json();
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
    }
}

const setCharacter = async (event) => {
    event.preventDefault();

    let character = input[0].value;
    const data = getData('character');

    let characterData = [data.name, data.films];

    localStorage.setItem(data.name, JSON.stringify(characterData));

    form[0].reset();
}

form[0].addEventListener("click", setCharacter);