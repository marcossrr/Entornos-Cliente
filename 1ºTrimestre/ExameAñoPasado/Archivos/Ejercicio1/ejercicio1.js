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

const removeForm = async ("https://rickandmortyapi.com/api/character") => {
        
} 