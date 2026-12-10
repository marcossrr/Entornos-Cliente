let form = document.getElementsByTagName('form');

const getData = async (searchTerm) => {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTerm}`);
        if (response.ok) {
            const jsonResponse = await response.json();
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
    }
}

const getWord = async (event) => {
    event.preventDefault();

    let searchTerm = document.getElementsByName('name')[0].value;
    const response = await getData('meanings');

    let definition = response.map(meanings => {
        
    })

    form[0].reset();
    
}

form[0].addEventListener("submit", getWord);
