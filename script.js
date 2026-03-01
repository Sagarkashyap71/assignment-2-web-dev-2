const API_KEY = "170b13131dcfd93f193a0c7384ff32a1"
const form = document.querySelector("#weather_form")
const weatherInfo = document.querySelector(".info")
form.addEventListener("submit",async(event)=>{
    event.preventDefault()
    const data = city.value
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=${API_KEY}`)
    const weatherData = await response.json()
    console.log(weatherData)
    weatherInfo.innerHTML=`<h3>Weather Info</h3>
    <p>City: ${weatherData.name}</p>
    <p>Temp: ${(weatherData.main.temp-273).toFixed(1)}C</p>
    <p>Weather: ${weatherData.weather[0].main}</p>
    <p>Humidity: ${weatherData.main.humidity}</p>
    <p>Speed: ${weatherData.wind.speed}m/s</p>`
})

