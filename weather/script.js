const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const cityName = document.getElementById('city-name');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const forecastDiv = document.getElementById('forecast');
const themeToggle = document.getElementById('theme-toggle');
const clearBtn = document.getElementById('clear-btn');

// Mock data for demo
const mockData = {
  city: 'Paris',
  temp: 22,
  desc: 'Sunny',
  humidity: 50,
  wind: 12,
  icon: '☀️',
  forecast: [
    { day: 'Mon', temp: 23, icon: '🌤' },
    { day: 'Tue', temp: 20, icon: '🌦' },
    { day: 'Wed', temp: 18, icon: '🌧' }
  ]
};

// Display weather
function displayWeather(data){
  cityName.textContent = data.city;
  temperature.textContent = `${data.temp}°C`;
  description.textContent = data.desc;
  humidity.textContent = `${data.humidity}%`;
  wind.textContent = `${data.wind} km/h`;
  weatherIcon.textContent = data.icon;
  weatherCard.classList.remove('hidden');

  // Display forecast
  forecastDiv.classList.remove('hidden');
  const forecastContainer = document.querySelector('.forecast-cards');
  forecastContainer.innerHTML = '';
  data.forecast.forEach(day => {
    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `<p>${day.day}</p><p>${day.icon}</p><p>${day.temp}°C</p>`;
    forecastContainer.appendChild(card);
  });
}

// Search button event
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if(city === '') return alert('Please enter a city');
  displayWeather({...mockData, city});
});

// Clear button
clearBtn.addEventListener('click', () => {
  cityInput.value = '';
  weatherCard.classList.add('hidden');
  forecastDiv.classList.add('hidden');
});

// Theme toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
