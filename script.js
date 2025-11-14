const API_KEY = '8faa05deb44db4fc31986f5d3062e5cb';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/';

document.addEventListener('DOMContentLoaded', function() {
    getWeather('Indore'); // Load default weather for Indore
});

document.getElementById('weatherForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const city = document.getElementById('cityInput').value;
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        const response = await fetch(`${BASE_URL}weather?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        updateCurrentWeather(data);
        getForecast(city);
    } catch (error) {
        document.getElementById('main').innerHTML = `<div class="error">${error.message}</div>`;
    }
}

function updateCurrentWeather(data) {
    document.getElementById('currentTemp').textContent = Math.round(data.main.temp) + '°';
    document.getElementById('feelsLike').textContent = `Feels like ${Math.round(data.main.feels_like)}°`;
    document.getElementById('humidity').textContent = data.main.humidity + '%';
    document.getElementById('clouds').textContent = data.clouds.all + '%';
    document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('description').textContent = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);
    document.getElementById('wind').textContent = `${data.wind.speed} km/h`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    document.getElementById('minMax').textContent = `${Math.round(data.main.temp_min)}°/${Math.round(data.main.temp_max)}°`;

    // Update date and time
    const now = new Date();
    document.getElementById('dateTime').textContent = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});

    // Update background based on weather description
    updateBackground(data.weather[0].description);
}

function updateBackground(description) {
    const descLower = description.toLowerCase();
    let bgClass = 'clear'; // default

    if (descLower.includes('clear')) {
        bgClass = 'clear';
    } else if (descLower.includes('cloud') || descLower.includes('overcast')) {
        bgClass = descLower.includes('cloud') ? 'cloudy' : 'overcast';
    } else if (descLower.includes('rain') || descLower.includes('drizzle') || descLower.includes('shower')) {
        if (descLower.includes('rain')) {
            bgClass = 'rain';
        } else if (descLower.includes('drizzle')) {
            bgClass = 'drizzle';
        } else if (descLower.includes('shower')) {
            bgClass = 'shower';
        }
    } else if (descLower.includes('thunder')) {
        bgClass = 'thunderstorm';
    } else if (descLower.includes('snow') || descLower.includes('sleet') || descLower.includes('blizzard')) {
        if (descLower.includes('snow')) {
            bgClass = 'snow';
        } else if (descLower.includes('sleet')) {
            bgClass = 'sleet';
        } else if (descLower.includes('blizzard')) {
            bgClass = 'blizzard';
        }
    } else if (descLower.includes('mist') || descLower.includes('fog') || descLower.includes('haze')) {
        if (descLower.includes('mist')) {
            bgClass = 'mist';
        } else if (descLower.includes('fog')) {
            bgClass = 'fog';
        } else if (descLower.includes('haze')) {
            bgClass = 'haze';
        }
    } else if (descLower.includes('ice')) {
        bgClass = 'ice';
    } else if (descLower.includes('sunny')) {
        bgClass = 'sunny';
    }

    // Apply the background class to body
    document.body.className = bgClass;
}

async function getForecast(city) {
    try {
        const response = await fetch(`${BASE_URL}forecast?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error('Forecast not available');
        }
        const data = await response.json();
        updateForecast(data);
    } catch (error) {
        console.error('Forecast error:', error);
    }
}

function updateForecast(data) {
    const forecastList = document.getElementById('forecastList');
    forecastList.innerHTML = '';
    // Take first 8 entries for hourly forecast
    const hours = data.list.slice(0, 8);
    hours.forEach((hour) => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        const time = new Date(hour.dt * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        card.innerHTML = `
            <div class="forecast-time">${time}</div>
            <div class="forecast-temp">${Math.round(hour.main.temp)}°</div>
            <div class="forecast-humidity">${hour.main.humidity}%</div>
        `;
        forecastList.appendChild(card);
    });
}
