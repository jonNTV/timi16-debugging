const body = document.body;
const joke = document.getElementById('joke');
const jokeButton = document.getElementById('jokeButton');

function createContainer (){
    const container = document.createElement('div');
    container.id = 'boxContainer';
    container.style.display = 'flex';
    container.style.backgroundColor = 'black'
    container.style.minWidth = "1200px"
    container.style.minHeight = "200px"
    body.appendChild(container);
}

function createRandomColor (){
    let color = "#";
    const baseLine = "0123456789ABCDEF";
    
    for(let i = 0; i < 6; i++){
        let random = Math.floor(Math.random() *16) + 1;
        color += baseLine[random];
    }

    return color;
}

function createBox(){
    const box = document.createElement('div');
    box.style.width = "100px";
    box.style.height = "100px";
    box.style.backgroundColor = createRandomColor();
    boxContainer.appendChild(box)
}

function createButton(){
    const button = document.createElement('button');
    button.innerHTML = "Submit";
    button.id = "boxButton";
    button.style.padding = '20px'
    body.appendChild(button);
}

async function fetchJoke () {
const response = await fetch('https://icanhazdadjoke.com/',{headers: {"Accept": "application/json"}});
const data = await response.json();
joke.innerHTML = data.joke;
}

function initialize () {
    createContainer();
    createButton();
    jokeButton.addEventListener('click', fetchJoke)
    boxButton.addEventListener('click', createBox);
}

initialize();



