import { Meteorology } from "./Meteorology.js";
import { Temperature } from "./Temperature.js";
import { format, parse, parseISO } from "date-fns";

import humidity from "./images/humidity.svg";
import pressure from "./images/pressure.svg";
import rain from "./images/rain.svg";
import sunrise from "./images/sunrise.svg";
import sunset from "./images/sunset.svg";
import wind from "./images/wind.svg";

class DomManipulation {
    static activeThermometriScale = "celsius";

    // Search meteorological data from user input
    static searchMeteorologicalData() {
        const form = document.querySelector("form");

        form.addEventListener("submit", (e)=> {
            e.preventDefault();

            const location = document.querySelector("#search").value;

            if(location != "") {

                //Change the city name to the name that is being serached
                const city = document.querySelector(".header .city h1")
                city.textContent = `${location}`;

                let meteoData = Meteorology.getMeteorologicalData(location);

                meteoData.then((response) => {
                    if(typeof response === 'object') {
                        let usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
                        this.showWeatherDataFromToday(usefulMeteorologicalData);

                        //remove the current day
                        response.days.splice(0,1)
                        DomManipulation.showNextDaysWeather(response.days);
                    }
                })
            }

        })
    }

    //show weather data from today in the page
    static showWeatherDataFromToday(weatherData){
        
        if(this.activeThermometriScale == "fahrenheit") {
            let convertedTemps = DomManipulation.changeThermometriScale([weatherData.feelslike, weatherData.temp, weatherData.tempmax, weatherData.tempmin],this.activeThermometriScale);
            
            [weatherData.feelslike, weatherData.temp, weatherData.tempmax, weatherData.tempmin] = convertedTemps
            console.log(convertedTemps)
        }

        let tempRounded = Number(weatherData.temp).toFixed(1);
        let feelslikeRounded = Number(weatherData.feelslike).toFixed(1);

        const header = document.querySelector(".header");
        const headerLeftCity = document.querySelector(".header .left .city")

        const hero = document.querySelector(".hero");
        const heroTitle = document.querySelector(".hero .title");
        const heroLeft = document.querySelector(".hero .main-containers .left")
        const heroRight = document.querySelector(".hero .main-containers .right")
        
        headerLeftCity.textContent = ``;

        const address = document.createElement("h1");

        const heroTemp = document.createElement("div");
        const heroTempExtra = document.createElement("div");
        const heroTempExtraHead = document.createElement("div");
        const heroTempTitle = document.createElement("h1");
        const buttons = document.createElement("div");
        const buttonCelsius = document.createElement("button");
        const separate = document.createElement("div");
        const buttonFahrenheit = document.createElement("button");
        const heroTempFeelsLike = document.createElement("p");
        const heroIcon = document.createElement("div");
        const weatherIcon = document.createElement("img")
        const conditions = document.createElement("h3")
        const tempMaxMin = document.createElement("div")
        const tempMaxContainer = document.createElement("div")
        const tempMinContainer = document.createElement("div")
        const tempFeelsLikeContainer = document.createElement("div")
        const tempMaxContainerLabel = document.createElement("p")
        const tempMinContainerLabel = document.createElement("p")
        const tempFeelsLikeLabel = document.createElement("p")
        const tempMax = document.createElement("p")
        const tempMin = document.createElement("p")
        let icon = null;

        heroTemp.className = "temp";
        heroTempExtra.className = "temp-extra";
        heroIcon.className = "icon";

        if(this.activeThermometriScale == "celsius") {
            buttonCelsius.className = "active"
        }else {
            buttonFahrenheit.className = "active"
        }

        tempMaxMin.className = "max-min";
        tempMaxContainer.className = "max";
        tempMinContainer.className = "min";
        heroTempExtraHead.className = "head";
        tempFeelsLikeContainer.className = "feelslike";

        address.textContent = `${weatherData.address}`;

        heroTempTitle.textContent = `${tempRounded}`

        buttonCelsius.textContent = "°C"
        buttonFahrenheit.textContent = "°F";
        tempFeelsLikeLabel.textContent = "Feels like:";
        heroTempFeelsLike.textContent = `${feelslikeRounded}`
        conditions.textContent = `${weatherData.conditions}`
        tempMax.textContent = `${weatherData.tempmax}`
        tempMin.textContent = `${weatherData.tempmin}`
        tempMaxContainerLabel.textContent = "Max:"
        tempMinContainerLabel.textContent = "Min:"

        icon = Temperature.getConditionIcon(weatherData.icon);
        weatherIcon.setAttribute("src", `${icon}`);
        weatherIcon.setAttribute("title", `${weatherData.icon}`);

        let temnow = Temperature.convertCelsiusToFahrenheit(weatherData.temp)
        Temperature.convertFahrenheitToCelsius(temnow);

        headerLeftCity.appendChild(address);

        heroLeft.appendChild(heroTemp);
        heroLeft.appendChild(heroIcon);

        heroTemp.appendChild(heroTempExtra)
        heroTempExtraHead.appendChild(heroTempTitle)
        heroTempExtraHead.appendChild(buttons)
        buttons.appendChild(buttonCelsius)
        buttons.appendChild(separate)
        buttons.appendChild(buttonFahrenheit)
        heroTempExtra.appendChild(heroTempExtraHead)
        heroTempExtra.appendChild(tempFeelsLikeContainer)
        tempFeelsLikeContainer.appendChild(tempFeelsLikeLabel)
        tempFeelsLikeContainer.appendChild(heroTempFeelsLike)
        heroIcon.appendChild(weatherIcon)
        heroIcon.appendChild(conditions)
        heroIcon.appendChild(tempMaxMin)
        tempMaxContainer.appendChild(tempMaxContainerLabel)
        tempMinContainer.appendChild(tempMinContainerLabel)
        tempMaxContainer.appendChild(tempMax)
        tempMinContainer.appendChild(tempMin)
        tempMaxMin.appendChild(tempMaxContainer)
        tempMaxMin.appendChild(tempMinContainer)

        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.windspeed, wind, "kmk/h", "Wind speed")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.humidity, humidity, "%", "Humidity")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.pressure, pressure, "hPa", "Pressure")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.precipprob, rain, "%", "Rain probability")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.sunrise, sunrise, "", "Sunrise")
        DomManipulation.createContainerForWeatherInformation(heroRight, weatherData.sunset, sunset, "", "Sunset")

        //if clicked and active scale is celsius convert temp to fahrenheit
        buttonCelsius.addEventListener("click", ()=> {
            if(this.activeThermometriScale != "celsius") {
                let elements = [heroTempTitle, heroTempFeelsLike, tempMax, tempMin, ]
                let nextDays = document.querySelectorAll(".boxes .box .temp-container p");
                nextDays = Array.from(nextDays);

                DomManipulation.changeThermometriScale(elements,this.activeThermometriScale)
                DomManipulation.changeThermometriScale(nextDays,this.activeThermometriScale) 

                buttonCelsius.className = "active";
                buttonFahrenheit.className = "";

                this.activeThermometriScale = "celsius"
            }
        })

        //if clicked and active scale is fahrenheit convert temp to celsius
        buttonFahrenheit.addEventListener("click", ()=> {
            if(this.activeThermometriScale != "fahrenheit") {
                let elements = [heroTempTitle, heroTempFeelsLike, tempMax, tempMin]
                let nextDays = document.querySelectorAll(".boxes .box .temp-container p");
                nextDays = Array.from(nextDays);

                DomManipulation.changeThermometriScale(elements,this.activeThermometriScale)
                DomManipulation.changeThermometriScale(nextDays,this.activeThermometriScale)

                buttonCelsius.className = ""
                buttonFahrenheit.className = "active";
                this.activeThermometriScale = "fahrenheit"

            }
        })
    }

    //function to create a model os box that olds one weather information
    static createContainerForWeatherInformation(parentElement, value, valueIcon, unit, label) {
        const container = document.createElement("div")
        const containerIcon = document.createElement("div")
        const containerInfo = document.createElement("div")
        const weatherInfoIcon = document.createElement("img")
        const weatherTitle = document.createElement("h3")
        const weatherLabel = document.createElement("p")

        container.className = "container";
        containerIcon.className = "container-icon";
        containerInfo.className = "container-info";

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

    // a function to change the weather scale, celsius to fahrenheit or vice versa
    static changeThermometriScale(array,scale) {
        let convertedTemps = []

        array.forEach(element => {
            if(typeof element == "object") {
                let temp = Number(element.textContent)
                let convertedTemp = null;

                if(scale == "celsius") {
                    convertedTemp = Temperature.convertCelsiusToFahrenheit(temp)
                }else {
                    convertedTemp = Temperature.convertFahrenheitToCelsius(temp)
                }
                
                element.textContent = convertedTemp;
            }else {

                let temp = Number(element)
                let convertedTemp = null;

                if(scale == "fahrenheit") {
                    convertedTemp = Temperature.convertCelsiusToFahrenheit(temp)
                }

                element = convertedTemp;
                convertedTemps.push(element)
            }
        });

        return convertedTemps

    }

    static showNextDaysWeather(days){

        const daysTitle = document.querySelector(".next-days .title")
        const daysBoxes = document.querySelector(".next-days .boxes")

        const daysTitleText = document.createElement("h1");

        daysTitle.textContent = ``;
        daysBoxes.textContent = ``;
        daysTitleText.textContent = `Next ${days.length} days weather`;

        daysTitle.appendChild(daysTitleText)

        //create box for each weather day
        days.forEach((day)=> {

            if(this.activeThermometriScale == "fahrenheit") {

                let convertedTemps = DomManipulation.changeThermometriScale([day.tempmax,day.tempmin],this.activeThermometriScale);
                
                [day.tempmax,day.tempmin] = convertedTemps
            }
            
            let convertedDay = parseISO(day.datetime);
            let formatedDay = format(convertedDay, "iii, MMM d")

            const dayBox = document.createElement("div");
            const weekDayContainer = document.createElement("div");
            const weatherIconContainer = document.createElement("div");
            const tempContainer = document.createElement("div");
            const rainContainer = document.createElement("div");

            const weekDay = document.createElement("h2");
            const weatherIcon = document.createElement("img");
            const tempMax = document.createElement("p");
            const tempMin = document.createElement("p");
            const rain = document.createElement("p");
            let icon = null;

            dayBox.className = "box";
            weekDayContainer.className = "week-day";
            weatherIconContainer.className = "icon-container";
            tempContainer.className = "temp-container";
            rainContainer.className = "rain-container";

            weekDay.textContent = `${formatedDay}`
            icon = Temperature.getConditionIcon(`${day.icon}`)
            weatherIcon.src = icon;
            weatherIcon.setAttribute(`title`, `${day.icon}`)
            tempMax.textContent = `${day.tempmax}`
            tempMin.textContent = `${day.tempmin}`
            rain.textContent = `Rain: ${day.precipprob}%`

            dayBox.appendChild(weekDayContainer)
            dayBox.appendChild(weatherIconContainer)
            dayBox.appendChild(tempContainer)
            dayBox.appendChild(rainContainer)

            weekDayContainer.appendChild(weekDay)
            weatherIconContainer.appendChild(weatherIcon)
            tempContainer.appendChild(tempMax)
            tempContainer.appendChild(tempMin)
            rainContainer.appendChild(rain)

            daysBoxes.appendChild(dayBox)
        })
    }

    static showTodaysDate() {
        const headerLeftDate = document.querySelector(".header .left .date")

        let todayDate = new Date();
        let todayDateFormated = format(todayDate,"EEEE, dd MMMM yyyy | p");
        const today = document.createElement("p");

        today.textContent = `${todayDateFormated}`;
        headerLeftDate.appendChild(today);
    }

    static showErrorMessage(location){
        const span = document.querySelector("form .error")
        const input = document.querySelector("form #search")
        const message = document.createElement("h2");

        message.textContent = "Data not found";
        message.classList.add("error-message");

        const message2 = message.cloneNode(true);
        const message3 = message.cloneNode(true);

        let divLeft = document.querySelector(".main-containers .left")
        let divRight = document.querySelector(".main-containers .right")
        let boxes = document.querySelector(".next-days .boxes")

        divLeft.classList.add("error-container")
        divRight.classList.add("error-container")
        boxes.classList.add("error-container")
        
        input.className = "invalid"
        span.textContent = "Please, insert a valid address (e.g. London)";

        divLeft.appendChild(message)
        divRight.appendChild(message2)
        boxes.appendChild(message3)
    }

    static removeErrorMessage(location){
        const span = document.querySelector("form .error")
        const input = document.querySelector("form #search")
        let errorContainer = document.querySelectorAll(".error-container");
        let messages = document.querySelectorAll(".error-message");

        messages.forEach((message)=>{
            message.remove();
        })

        errorContainer.forEach((container)=>{
            container.classList.remove("error-container");
        })
        
        input.className = "valid"
        span.textContent = "";
    }
}

export { DomManipulation }