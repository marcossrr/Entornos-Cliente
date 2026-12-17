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

const getChapter = async (event) => {
    event.preventDefault();

    let searchTerm = form[0].elements[0].value;

    form[0].reset();

    let data = await getData(`https://rickandmortyapi.com/api/episode/${searchTerm}`)

    let episode = { name: data.name, airDate: data.air_date, episode: data.episode };

    console.log(data.characters);

    const characters = await Promise.all(
    data.characters.map(async urlCharacters => {
        let data = await getData(urlCharacters);
        return {name: data.name, image: data.image};
    }));

    if(document.getElementsByClassName('card').length > 0){
        Array.from(document.getElementsByClassName('card')).map(element => element.remove());
    }


    const card = document.createElement('div');
    card.className = 'card';
    let p1 = document.createElement('p');
    let p2 = document.createElement('p');
    let p3 = document.createElement('p');
    p1.textContent = episode.name;
    p2.textContent = episode.airDate;
    p3.textContent = episode.episode;
    let container1 = document.createElement('div');
    container1.className = 'container1';
    let imageContainer = document.createElement('div');
    imageContainer.className = 'image-container';
    let img = document.createElement('img');
    img.src = characters.image;
    let caption = document.createElement('span');
    caption.className = 'caption';
    caption.textContent = characters.name;
    let render = document.createElement('div');
    render.className = 'render';
    let next = document.createElement('button');
    next.textContent = "Siguiente";
    let prev = document.createElement('button');
    prev.textContent = "Anterior";

    document.getElementsByTagName("body")[0].appendChild(card);
    document.getElementsByClassName('card')[0].appendChild(p1);
    document.getElementsByClassName('card')[0].appendChild(p2);
    document.getElementsByClassName('card')[0].appendChild(p3);
    document.getElementsByClassName('card')[0].appendChild(container1);
    document.getElementsByClassName('container1')[0].appendChild(imageContainer);
    document.getElementsByClassName('image-container')[0].appendChild(img);
    document.getElementsByClassName('container1')[0].appendChild(caption);
    document.getElementsByClassName('card')[0].appendChild(render);
    document.getElementsByClassName('render')[1].appendChild(next);
    document.getElementsByClassName('render')[1].appendChild(prev);
}

const next = () => {
    
}


form[0].addEventListener('submit', getChapter);