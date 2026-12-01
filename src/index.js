import "./styles.css";
import { Meteorology } from "./Meteorology.js";
import { DomManipulation } from "./DomManipulation.js";

DomManipulation.searchMeteorologicalData();

let meteoData = Meteorology.getMeteorologicalData("Maputo");
let usefulMeteorologicalData = null;

meteoData.then((response) => {
  usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
  DomManipulation.showWeatherDataFromToday(usefulMeteorologicalData);
});
