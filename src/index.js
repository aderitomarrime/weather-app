import "./styles.css";
import { Meteorology } from "./Meteorology.js";
import { DomManipulation } from "./DomManipulation.js";

DomManipulation.searchMeteorologicalData();
Meteorology
let meteoData = Meteorology.getMeteorologicalData("Maputo");
let usefulMeteorologicalData = null;

meteoData.then((response) => {
  usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
  console.log(usefulMeteorologicalData);
});
