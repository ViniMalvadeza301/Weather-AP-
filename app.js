const myApiKey = "8a1c0cb769a6ecdd5da10929e8fd5ef1";

const inputCity = document.getElementById('inputCidade');
//console.log(inputCity);
const buttonCity = document.getElementById('botaoCidade');
//console.log(buttonCity);

inputCity.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkCity()
})

buttonCity.addEventListener('click', () => checkCity());

function checkCity() {
    let city = '';

    const cityName = document.getElementById('inputCidade').value;
    const cityNameFormatado = cityName.trim();

    if (cityNameFormatado != "") {
        city = cityNameFormatado;
    } else {
        alert('Entrada vazia!')
    }

    buildUrl(city);
}

function buildUrl(city) {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${myApiKey}&units=metric&lang=pt_br`;
    //console.log(url);
    callApi(url);
}

async function callApi(url) {
    try {
    const api = await fetch(url);
    const data = await api.json();

    console.log(data);
    const clima = `${data.main.temp} C`;
    console.log(clima)
    const nome = data.name;
    console.log(nome);
    const umidade = `${data.main.humidity}%`;
    console.log(umidade);
    const vento = `${data.wind.speed} km/h`;
    console.log(vento);
    const ceu = data.weather[0].main;
    console.log(ceu);

    displayInformation(clima, nome, umidade, vento, ceu);

    } catch (err) {
        console.log(err);
    }

}

function displayInformation(clima, nome, umidade, vento, ceu) {
    const climaValor = document.getElementById("clima").textContent = clima;
    const nomeValor = document.getElementById("nomeCidade").textContent = nome;
    const umidadeValor = document.getElementById("umidade").textContent = umidade;
    const ventoValor = document.getElementById("vento").textContent = vento;
    
    // paradas de imagem continuar
}