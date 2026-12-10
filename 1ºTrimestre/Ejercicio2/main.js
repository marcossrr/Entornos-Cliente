let photos = document.getElementsByClassName('photo');
let modal = document.getElementsByClassName('modal');
let closeButton = document.getElementsByClassName('close-button');
let h1 = document.getElementsByTagName('h1')[1];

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

const getFilm = async () => {
    const response = await getData('https://swapi.dev/api/films/');

    Array.from(photos).map((element, i)) => {
        
    let title = response.items[i].title;
    let director = response.items[i].director;
    let relase = response.items[i].relase_date;
    let character = response.item[i].characters;

    let paragraph = createElement('p');
    h1.insertAdjacentElement('afterbegin', paragraph);

    
    modal[0].style.display = "block";
}
}

photos.addEventeListener('click', getFilm);