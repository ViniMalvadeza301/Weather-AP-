# Weather Web

Um site simples de clima que mostra temperatura, umidade, vento e o estado do céu usando dados da **API OpenWeather**.

---

## API usada

O projeto utiliza a **OpenWeather API**, que fornece dados em tempo real sobre o clima.

Endpoint utilizado:

```
https://api.openweathermap.org/data/2.5/weather?q={cidade}&appid={SUA_CHAVE}&units=metric&lang=pt_br
```

A API retorna informações como:

* Temperatura (°C)
* Umidade (%)
* Velocidade do vento (km/h)
* Ícone representando o estado do céu (ex: sol, nuvens, chuva)

---

## Funcionalidades

* Busca o clima de qualquer cidade.
* Mostra temperatura, umidade, vento e ícone do tempo.
* Salva a última pesquisa no navegador.

---

## Como usar

1. Digite o nome da cidade no campo de busca.
2. Pressione **Enter** ou clique em **search**.
3. Veja as informações atualizadas na tela.

---

## Arquivos principais

* **index.html** – estrutura da página.
* **style.css** – aparência do site.
* **app.js** – lógica para buscar e exibir os dados do clima.

---

## Observações

* Este projeto é apenas para fins de aprendizado.
* Não é recomendado deixar a chave da API pública se for colocar online.

---

Feito com ❤️ por Vinicius.
