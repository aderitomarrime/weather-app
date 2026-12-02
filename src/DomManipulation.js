import { Meteorology } from "./Meteorology.js";

import humidity from "./images/humidity.svg";
import pressure from "./images/pressure.svg";
import rain from "./images/rain.svg";
import sunrise from "./images/sunrise.svg";
import sunset from "./images/sunset.svg";
import wind from "./images/wind.svg";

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
        heroLeft.textContent = ``;
        heroRight.textContent = ``;

        const address = document.createElement("h1");
        const today = document.createElement("p");

        const heroTemp = document.createElement("div");
        const heroTempExtra = document.createElement("div");
        const heroTempTitle = document.createElement("h1");
        const buttonCelsius = document.createElement("button");
        const buttonFahrenheit = document.createElement("button");
        const heroTempFeelsLike = document.createElement("p");
        const heroIcon = document.createElement("div");
        const weatherIcon = document.createElement("img")
        const conditions = document.createElement("h3")
        const tempMaxMin = document.createElement("div")
        const tempMax = document.createElement("p")
        const tempMin = document.createElement("p")
        let icon = null;

        heroTemp.classList = "temp";
        heroTempExtra.classList = "temp-extra";
        heroIcon.classList = "icon";

        tempMaxMin.classList = "max-min";

        address.textContent = `${weatherData.address}`;
        today.textContent = `${weatherData.date}`;

        heroTempTitle.textContent = `${weatherData.temp}`

        buttonCelsius.textContent = "°C"
        buttonFahrenheit.textContent = "°F";
        heroTempFeelsLike.textContent = `Feels like: ${weatherData.feelslike}`
        conditions.textContent = `${weatherData.conditions}`
        tempMax.textContent = `Max: ${weatherData.tempmax}`
        tempMin.textContent = `Min: ${weatherData.tempmin}`

        if(weatherData.icon == 'snow') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow.svg`;
        }else if(weatherData.icon == 'snow-showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow-showers-day.svg`;
        }else if(weatherData.icon == 'snow-showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow-showers-night.svg`;
        }else if(weatherData.icon == 'thunder-rain') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-rain.svg`;
        }else if(weatherData.icon == 'thunder-showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-showers-day.svg`;
        }else if(weatherData.icon == 'thunder-showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-showers-night.svg`;
        }else if(weatherData.icon == 'rain') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/rain.svg`;
        }else if(weatherData.icon == 'showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/showers-day.svg`;
        }else if(weatherData.icon == 'showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/showers-night.svg`;
        }else if(weatherData.icon == 'fog') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/fog.svg`;
        }else if(weatherData.icon == 'wind') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/wind.svg`;
        }else if(weatherData.icon == 'cloudy') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/cloudy.svg`;
        }else if(weatherData.icon == 'partly-cloudy-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-day.svg`
        }else if(weatherData.icon == 'partly-cloudy-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-night.svg`;
        }else if(weatherData.icon == 'clear-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/clear-day.svg`;
        }else if(weatherData.icon == 'clear-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/clear-night.svg`;
        }else if(weatherData.icon == 'thunder') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder.svg`;
        }else if(weatherData.icon == 'sleet') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/sleet.svg`;
        }else if(weatherData.icon == 'hail') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/hail.svg`;
        }else {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-day.svg`
        }
        weatherIcon.setAttribute("src", `${icon}`);

        headerLeft.appendChild(address);
        headerLeft.appendChild(today);

        heroLeft.appendChild(heroTemp);
        heroLeft.appendChild(heroIcon);

        heroTemp.appendChild(heroTempExtra)
        heroTempExtra.appendChild(heroTempTitle)
        heroTempExtra.appendChild(buttonCelsius)
        heroTempExtra.appendChild(buttonFahrenheit)
        heroTemp.appendChild(heroTempFeelsLike)
        heroIcon.appendChild(weatherIcon)
        heroIcon.appendChild(conditions)
        heroIcon.appendChild(tempMaxMin)
        tempMaxMin.appendChild(tempMax)
        tempMaxMin.appendChild(tempMin)

        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.windspeed, wind, "kmk/h", "Wind")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.humidity, humidity, "%", "Humidity")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.pressure, pressure, "hPa", "Pressure")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.precipprob, rain, "%", "Rain probability")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.sunrise, sunrise, "", "Sunrise")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.sunset, sunset, "", "Sunset")
    }

    static createContainerForWeatherInformation(parentElement, value, valueIcon, unit, label) {
        const container = document.createElement("div")
        const containerIcon = document.createElement("div")
        const containerInfo = document.createElement("div")
        const weatherInfoIcon = document.createElement("img")
        const weatherTitle = document.createElement("h3")
        const weatherLabel = document.createElement("p")

        container.classList = "container";
        containerIcon.classList = "container-icon";
        containerInfo.classList = "container-info";

        weatherTitle.textContent = `${value} ${unit}`
        weatherLabel.textContent = `${label}`;
        weatherInfoIcon.setAttribute("src", `${valueIcon}`);

        container.appendChild(containerIcon)
        container.appendChild(containerInfo)
        containerIcon.appendChild(weatherInfoIcon)
        containerInfo.appendChild(weatherTitle)
        containerInfo.appendChild(weatherLabel);
        parentElement.appendChild(container)
    }
}

export { DomManipulation }