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
        headerLeft.textContent = ``;

        const address = document.createElement("h1");
        const today = document.createElement("p");

        address.textContent = `${weatherData.address}`;
        today.textContent = `${weatherData.date}`;

        headerLeft.appendChild(address);
        headerLeft.appendChild(today);
    }
}

export { DomManipulation }