import "./styles.css";
import { Meteorology } from "./Meteorology.js";
import { DomManipulation } from "./DomManipulation.js";

DomManipulation.searchMeteorologicalData();
DomManipulation.showTodaysDate();

//set default city for meteorological data
let meteoData = Meteorology.getMeteorologicalData("Maputo");
let usefulMeteorologicalData = null;

meteoData.then((response) => {
  usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
  DomManipulation.showWeatherDataFromToday(usefulMeteorologicalData);

  //remove the current day
  response.days.splice(0, 1);
  DomManipulation.showNextDaysWeather(response.days);
});
