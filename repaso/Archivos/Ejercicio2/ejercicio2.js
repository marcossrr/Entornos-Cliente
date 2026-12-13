let form = document.getElementsByTagName('form');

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

const getEpisode = async (event) => {
    event.preventDefault();

    let searchTerm = form[0].elements[0].value;

    form[0].reset();

    let data = await getData(`https://rickandmortyapi.com/api/episode/?name=${searchTerm}`);

    const characters = await Promise.all(
    data.results[0].characters.map(async character => {
        let data = await getData(character);
        return {name: data.name, image: data.image};
    }));

    if (document.getElementsByClassName('photo').length > 0) {
        Array.from(document.getElementsByClassName('photo')).map(element => element.remove());
    }

    characters.map(card => createCard(card));
}

const createCard = (card) => {

    let photo = document.createElement('div');
    photo.className = 'photo';
    let imageContainer = document.createElement('div');
    imageContainer.className = 'imageContainer';
    let img = document.createElement('img');
    img.src = card.image;
    let span = document.createElement('span');
    span.className = 'caption';
    span.textContent = card.name;

    photo.appendChild(imageContainer);
    imageContainer.appendChild(img);
    photo.appendChild(span);

    document.getElementById('page').appendChild(photo);
}

form[0].addEventListener('submit', getEpisode);