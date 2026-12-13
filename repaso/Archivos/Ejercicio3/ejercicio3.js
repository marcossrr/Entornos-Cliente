let form = document.getElementsByTagName('form');
let card = document.getElementsByClassName('caption')[0];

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
const getFilm = async (event) => {
    event.preventDefault();

    let searchTerm = form[0].elements[0].value;

    form[0].reset;

    let data = await getData(`https://swapi.dev/api/films/?search=${searchTerm}`)

    let openingCrawl = data.results[0].opening_crawl;

    card.innerHTML = "";

    let i = 0;
    let interval = setInterval(() => {
        card.innerHTML += openingCrawl[i];

        i++;

    if (i >= openingCrawl.length) {
        clearInterval(interval);
    }

    }, 2);
}

form[0].addEventListener('submit', getFilm);