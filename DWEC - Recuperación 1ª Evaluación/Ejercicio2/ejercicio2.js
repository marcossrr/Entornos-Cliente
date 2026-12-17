let photo = document.getElementsByClassName('photo');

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

const getPokemons = async () => {
    let dataPikachu = await getData('https://pokeapi.co/api/v2/pokemon/pikachu');
    let dataDitto = await getData('https://pokeapi.co/api/v2/pokemon/ditto');
    let dataBulbasaur = await getData('https://pokeapi.co/api/v2/pokemon/bulbasaur');

    window.localStorage.setItem('pikachu', 'dataPikachu');
    window.localStorage.setItem('ditto', 'dataDitto');
    window.localStorage.setItem('bulbasaur', 'dataBulbasaur');
}
 for(i = 0; i > photo.length; i++){ 
    const clickRemove = () => {
        photo[i].remove();
 }
}

getPokemons();

photo[i].addEventListener('click', clickRemove);