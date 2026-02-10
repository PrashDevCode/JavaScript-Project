document.addEventListener('DOMContentLoaded', () => {
    const cityInput=document.getElementById("city-input");
    const btn=document.getElementById("search-button");
    const weather=document.getElementById("weather-info");
    const cityName=document.getElementById("city-name");
    const temp=document.getElementById("temperature");
    const desp=document.getElementById("description");
    const error=document.getElementById("error-message");

    const API_KEY= "127f9b99a6090d3262718ff4fa1b23ea";
    
    btn.addEventListener('click', async ()=> {
        const city=cityInput.value.trim();
        if(!city) return;

        try {
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);
        } catch (error) {
            showError();
        }
    })

     async function fetchWeatherData(city){
        const url=`https://api.openweathermap.org/data/3.0/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response=await fetch(url);
        console.log(typeof response);
        console.log("RESPONSE",response);

    }
    function displayWeatherData(weather){

    }
    function showError(){
        weather.classList.add('hidden');
        error.classList.remove('hidden');
    }

}) 
