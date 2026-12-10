let cats = document.getElementsByName('cats');
let div = document.createElement('div');

cats[0].insertAdjacentElement("afterend", div);

async function tenCats(e) {
    let data = await getData("https://api.thecatapi.com/v1/images/search?limit=10");

    let images = data.map(element => {
        return `<img src="${element.url}">`;
    });

    div.innerHTML = images.join('');
}

cats[0].addEventListener('click', (e) => tenCats(e));