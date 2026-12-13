let form = document.getElementsByTagName('form');
let modal = document.getElementsByClassName('modal')[0];
let closeButton = document.getElementsByClassName('close-button')[0];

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

const getCharacter = async (event) => {
    event.preventDefault(event);

    let searchTerm = form[0].elements[0].value;

    form[0].reset();

    let data = await getData(`https://rickandmortyapi.com/api/character/?name=${searchTerm}`);

    let name = data.results[0].name;
    let image = data.results[0].image;

    const episodes = await Promise.all(
        data.results[0].episode.map(async (urlEpisode) => {
            let data = await getData(urlEpisode);
            return data.name;
        }
        ))

    let character = {
        name: name,
        image: image,
        episodes: episodes
    }

    localStorage.setItem(searchTerm, JSON.stringify(character));

}
const getCharacterFromLocalStorage = async (event) => {
    event.preventDefault(event);

    let searchTerm = form[1].elements[0].value;
    console.log(searchTerm);
    form[1].reset();

    let character = localStorage.getItem(searchTerm);

    let data = JSON.parse(character);

    document.getElementsByTagName('img')[0].src = data.image;
    document.getElementsByClassName('tag')[0].textContent = data.name;

    if (document.getElementsByTagName('p').length > 0) {
        Array.from(document.getElementsByTagName('p')).map(element => element.remove());
    }

    data.episodes.map(episode => {
        let p = document.createElement('p');
        p.textContent = episode;
        document.getElementsByClassName('card-body')[0].appendChild(p);
    })
    modal.className = 'modal show-modal';
}

const closeModal = () => {
    modal.className = 'modal';
}

form[0].addEventListener('submit', getCharacter);
form[1].addEventListener('submit', getCharacterFromLocalStorage);
closeButton.addEventListener('click', closeModal);