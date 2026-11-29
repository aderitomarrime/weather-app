import { Meteorology } from "./Meteorology.js";

class DomManipulation {
    static searchMeteorologicalData() {
        const form = document.querySelector("form");

        form.addEventListener("submit", (e)=> {
            e.preventDefault();

            const location = document.querySelector("#search").value;
            let meteoData = Meteorology.getMeteorologicalData(location);

            meteoData.then((response) => {
                if(typeof response === 'object') {
                    let usefulMeteorologicalData = Meteorology.getUsefulMeteorologicalData(response);
                    console.log(usefulMeteorologicalData);
                }
            })
        })
    }
}

export { DomManipulation }