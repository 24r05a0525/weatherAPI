const apiKey = '9613ff638e5efb482c51fdcd21c1d261';

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            document.getElementById('weatherDisplay').innerHTML = `<p>Error: ${data.message}</p>`;
            return;
        }

        const { main: { temp, humidity }, weather, wind: { speed }, sys: { country }, name } = data;
        const [{ main: weatherMain, description, icon }] = weather;

        const weatherHTML = `
            <h2>Weather in ${name}, ${country}</h2>
            <p>Temperature: ${temp} °C</p>
            <p>Weather: ${weatherMain} (${description})</p>
            <p>Humidity: ${humidity}%</p>
            <p>Wind: ${speed} m/s</p>
            <img src="https://openweathermap.org/img/w/${icon}.png" alt="Weather icon">
        `;
        document.getElementById('weatherDisplay').innerHTML = weatherHTML;

    } catch (error) {
        console.error('Failed to fetch weather data:', error);
        alert('Failed to fetch weather data.');
    }
}
