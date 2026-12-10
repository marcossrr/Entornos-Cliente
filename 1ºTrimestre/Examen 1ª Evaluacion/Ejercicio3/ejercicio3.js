let modal = document.getElementsByClassName('modal')[0];
let form = document.getElementsByTagName('form');
let input = document.getElementsByTagName('input');
let img = document.getElementsByTagName('img');



document.getElementsByTagName('h1')[0].addEventListener('click', function () {
    modal.className = 'modal show-modal';
});

document.getElementsByClassName('close-button')[0].addEventListener('click', function () {
    modal.className = 'modal';
});

const getData = async (searchTerm) => {
    try {
        const response = await fetch(`https://api.github.com/search/users?q=${searchTerm}`);
        if (response.ok) {
            const jsonResponse = await response.json();
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
    }
}

const setAvatar = async (event) => {
    event.preventDefault();

    let user = ('input')[0].value;
    const data = await getData('user');

    let avatar = data.avatar_url

    localStorage.setItem(data.avatar, JSON.stringify(avatar));

    form[0].reset();

}