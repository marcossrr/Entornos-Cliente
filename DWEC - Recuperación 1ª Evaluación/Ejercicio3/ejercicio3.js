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

const getProfiles = async (event) => {
    event.preventDefault();

    let searchTerm = form[0].elements[0].value;

    form[0].reset();

    let data = await getData(`https://api.github.com/search/users?q=${searchTerm}`)

    

    window.localStorage.setItem()
}

form[0].addEventListener('submit', getProfiles);