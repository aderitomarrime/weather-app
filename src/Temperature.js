class Temperature {
    static getConditionIcon(condition) {
        let icon = null;
        if(condition == 'snow') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow.svg`;
        }else if(condition == 'snow-showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow-showers-day.svg`;
        }else if(condition == 'snow-showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/snow-showers-night.svg`;
        }else if(condition == 'thunder-rain') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-rain.svg`;
        }else if(condition == 'thunder-showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-showers-day.svg`;
        }else if(condition == 'thunder-showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder-showers-night.svg`;
        }else if(condition == 'rain') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/rain.svg`;
        }else if(condition == 'showers-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/showers-day.svg`;
        }else if(condition == 'showers-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/showers-night.svg`;
        }else if(condition == 'fog') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/fog.svg`;
        }else if(condition == 'wind') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/wind.svg`;
        }else if(condition == 'cloudy') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/cloudy.svg`;
        }else if(condition == 'partly-cloudy-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-day.svg`
        }else if(condition == 'partly-cloudy-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-night.svg`;
        }else if(condition == 'clear-day') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/clear-day.svg`;
        }else if(condition == 'clear-night') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/clear-night.svg`;
        }else if(condition == 'thunder') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/thunder.svg`;
        }else if(condition == 'sleet') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/sleet.svg`;
        }else if(condition == 'hail') {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/hail.svg`;
        }else {
            icon = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/refs/heads/main/SVG/2nd%20Set%20-%20Color/partly-cloudy-day.svg`
        }

        return icon;
    }

    static convertCelsiusToFahrenheit(tempInCelsius) {
        let fahrenheit =(tempInCelsius * 9/5) + 32 
        fahrenheit = fahrenheit.toFixed(1);
        return fahrenheit
    }

    static convertFahrenheitToCelsius(tempInFahrenheit) {
        let celsius = (tempInFahrenheit - 32) * 5/9;
        celsius = celsius.toFixed(1);
        return celsius
    }
}

export { Temperature }