const form = document.querySelector('#form-card');
const mural = document.querySelector('#container-cards');
const pConselho = document.querySelector('#conselho');

fetch('https://api.adviceslip.com/advice')
    .then(response => response.json())
    .then(data => {
        pConselho.textContent = data.slip.advice;
    });

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const titulo = document.querySelector('#topico').value;
    const texto = document.querySelector('#descricao').value;

    const novoCard = document.createElement('div');
    novoCard.classList.add('card-estudo');

    novoCard.innerHTML = `
        <h3>${titulo}</h3>
        <p>${texto}</p>
    `;

    mural.appendChild(novoCard);
    form.reset();
});