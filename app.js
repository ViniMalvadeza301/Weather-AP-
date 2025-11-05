window.addEventListener("load", () => {
    const pegarDados = localStorage.getItem("dados");
    if (pegarDados) {
        const dado = JSON.parse(pegarDados);
        displayInformation(
            dado.clima,
            dado.nome,
            dado.umidade,
            dado.vento,
            dado.ceuImg,
            dado.ceu
        )
    }
})

const myApiKey = "SUA_CHAVE_AQUI";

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
        const ceuImg = data.weather[0].icon;
        console.log(ceuImg);
        const ceu = data.weather[0].main;
        console.log(ceu);

        displayInformation(clima, nome, umidade, vento, ceuImg, ceu);

    } catch (err) {
        console.log("ERRO: " + err);
        alert("Verifique se a cidade está com o nome correto!");
    }

}

function displayInformation(clima, nome, umidade, vento, ceuImg, ceu) {

    const climaValor = document.getElementById("clima").textContent = clima;
    const nomeValor = document.getElementById("nomeCidade").textContent = nome;
    const umidadeValor = document.getElementById("umidade").textContent = umidade;
    const ventoValor = document.getElementById("vento").textContent = vento;
    const ceuImagem = document.getElementById("ceu");
    ceuImagem.src = `https://openweathermap.org/img/wn/${ceuImg}@2x.png`;
    ceuImagem.alt = `${ceu}`;
    
    const arraySalvar = {clima, nome, umidade, vento, ceuImg, ceu};
    const salvarSet = localStorage.setItem("dados", JSON.stringify(arraySalvar));
}
