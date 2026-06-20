const form = document.getElementById("form");
const city = document.getElementById("city");
const temperatureClass = document.getElementById("temperature");
const iconClass = document.getElementById("icon");
const detailsClass = document.getElementById("details");
const descriptionClass = document.getElementById("description");
const weatherClass = document.getElementById("weather");


const apiKey = "ff8a0788fe4b317c48e6e90422943b26";


form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityValue = city.value;
    getWeather(cityValue);
});

async function getWeather(cityValue) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();
        console.log(data);


        const temperature = Math.round(data.main.temp);
        const icon = data.weather[0].icon;
        const details = [
            `Hissedilen: ${Math.round(data.main.feels_like)}`,
            `Nem: ${data.main.humidity}%`,
            `Rüzgar: ${data.wind.speed}m/s`
        ]
        iconClass.innerHTML = `<img src="http://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;

        temperatureClass.textContent = `${temperature}°C`;
        const detailsNew = details.map((detail) => `<div>${detail}</div>`).join("");
        console.log(detailsNew);
        descriptionClass.textContent = "";
        detailsClass.innerHTML = detailsNew;
    } catch (error) {
        iconClass.innerHTML = "";
        temperatureClass.textContent = "";
        detailsClass.innerHTML = "";
        descriptionClass.textContent = "Lütfen geçerli bir şehir giriniz";
    }

}

