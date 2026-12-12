import { Loader } from "./Loader.js";
import { DomManipulation } from "./DomManipulation.js";

class Meteorology {
  static async getMeteorologicalData(location) {
    try {
      Loader.addLoadingElement();
      location = location.toLowerCase();

      let response = await fetch(` 
                                https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&elements=add:sunrise,add:sunset
                            `);              
      if (response.ok) {
        DomManipulation.removeErrorMessage();
        let meteorologicalData = await response.json();
        return meteorologicalData;
      } else {
        throw new Error("not found");
      }
    } catch (error) {
      DomManipulation.showErrorMessage();
      console.error(error);
    } finally {
      Loader.removeLoadingElement();
    }
  }

  static getUsefulMeteorologicalData(meteorologicalData) {
    const address = meteorologicalData.address;
    const temp = meteorologicalData.currentConditions.temp;
    const tempmax = meteorologicalData.days[0].tempmax;
    const tempmin = meteorologicalData.days[0].tempmin;
    const feelslike = meteorologicalData.currentConditions.feelslike;
    const conditions = meteorologicalData.currentConditions.conditions;
    const humidity = meteorologicalData.currentConditions.humidity;
    const icon = meteorologicalData.currentConditions.icon;
    const windspeed = meteorologicalData.currentConditions.windspeed;
    const pressure = meteorologicalData.currentConditions.pressure;
    const sunrise = meteorologicalData.currentConditions.sunrise;
    const sunset = meteorologicalData.currentConditions.sunset;
    const precipprob = meteorologicalData.days[0].precipprob;
    const date = meteorologicalData.days[0].datetime;

    const usefulMeteorologicalData = {
      address,
      temp,
      tempmax,
      tempmin,
      feelslike,
      conditions,
      humidity,
      icon,
      windspeed,
      pressure,
      sunrise,
      sunset,
      precipprob,
      date,
    };

    return usefulMeteorologicalData;
  }
}

export { Meteorology };
