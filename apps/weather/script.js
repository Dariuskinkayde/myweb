//weather app

const cityName= document.getElementById("cityName");

const getWeather = document.getElementById("getWeather");
const apikey = "7658139c6a486b2204861db0ec96a1f4";

// we neeed
// event listener ... async function that fetchs api
getWeather.addEventListener("click", async () => {
    try{
        const city = cityName.value;
        const geoRespo = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=${1}&appid=${apikey}`);
    
        if(!geoRespo.ok){
            throw new Error("couldn't find geo location");
            
        }
        else{
            const geoData = await geoRespo.json();
            if (geoData.length === 0) {
                throw new Error("City not found");
            }

            const {lat, lon} = geoData[0];



            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}`);
    
            if(!response.ok){
                throw new Error("couldn't find city");
            }
            const data = await response.json();
    
            console.log(data.weather[0].description)
    
            displayWeather(data)
        }
        
    }
    catch(error){
        console.error(error);
        displayError(error);
    }

});
function displayWeather(data){
    const{name, } = data;

    const nameOfCity = document.getElementById("name");
    nameOfCity.textContent = name;
    const tempOfCity = document.getElementById("temp");
    tempOfCity.textContent =`Temp : ${(data.main.temp - 273).toFixed()}°C` ;
    const humidity = document.getElementById("humidity");
    humidity.textContent = `Humidity : ${data.main.humidity}`;
    const description = document.getElementById("description");
    description.textContent = data.weather[0].description;

}
function displayError(msg){
    cityName.value=msg;
}