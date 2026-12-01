import { Meteorology } from "./Meteorology.js";

class DomManipulation {

    // Search meteorological data from user input
    static searchMeteorologicalData() {
        const form = document.querySelector("form");

        form.addEventListener("submit", (e)=> {
            e.preventDefault();

            const location = document.querySelector("#search").value;
            let meteoData = Meteorology.getMeteorologicalData(location);

            meteoData.then((response) => {
                if(typeof response === 'object') {
                    let usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
                    this.showWeatherDataFromToday(usefulMeteorologicalData);
                }
            })
        })
    }

    //show weather data from today in the page
    static showWeatherDataFromToday(weatherData){
        console.log(weatherData)

        const header = document.querySelector(".header");
        const headerLeft = document.querySelector(".header .left")
        const hero = document.querySelector(".hero");
        const heroTitle = document.querySelector(".hero .title");
        const heroLeft = document.querySelector(".hero .main-containers .left")
        const heroRight = document.querySelector(".hero .main-containers .right")
        
        headerLeft.textContent = ``;

        const address = document.createElement("h1");
        const today = document.createElement("p");

        const heroTitleText = document.createElement("h2");
        const heroTemp = document.createElement("div");
        const heroTempExtra = document.createElement("div");
        const heroTempTitle = document.createElement("h1");
        const buttonCelsius = document.createElement("button");
        const buttonFahrenheit = document.createElement("button");
        const heroTempFeelsLike = document.createElement("p");
        const heroIcon = document.createElement("div");

        heroTemp.classList = "temp";
        heroTempExtra.classList = "temp-extra";
        heroIcon.classList = "icon";

        address.textContent = `${weatherData.address}`;
        today.textContent = `${weatherData.date}`;

        heroTitleText.textContent = "Today's Weather"
        heroTempTitle.textContent = `${weatherData.temp}`
        buttonCelsius.textContent = "°C"
        buttonFahrenheit.textContent = "°F";
        heroTempFeelsLike.textContent = `Feels like: ${weatherData.feelslike}`

        headerLeft.appendChild(address);
        headerLeft.appendChild(today);

        heroTitle.appendChild(heroTitleText);
        heroLeft.appendChild(heroTemp);
        heroLeft.appendChild(heroIcon);

        heroTemp.appendChild(heroTempExtra)
        heroTempExtra.appendChild(heroTempTitle)
        heroTempExtra.appendChild(buttonCelsius)
        heroTempExtra.appendChild(buttonFahrenheit)
        heroTemp.appendChild(heroTempFeelsLike)
    }
}

export { DomManipulation }