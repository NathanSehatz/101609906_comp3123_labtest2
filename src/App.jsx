import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import { getWeather } from './services/weatherService';
import './App.css';

function App() {
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const subscription = getWeather(city).subscribe({
      next: data => {
        setWeather(data);
        setLoading(false);
        setError('');
      },
      error: err => {
        setWeather(null);
        setLoading(false);

        if (err.response?.status === 404) {
          setError('City not found. Please try another city.');
        } else if (err.response?.status === 401) {
          setError('Invalid or inactive API key.');
        } else {
          setError('Unable to retrieve weather data. Please try again.');
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [city]);

  function handleSearch(newCity) {
    if (newCity.toLowerCase() !== city.toLowerCase()) {
      setLoading(true);
      setError('');
      setCity(newCity);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="branding">
          <h1>Atmosphere</h1>
          <p>Your live weather dashboard</p>
        </div>

        <SearchBar onSearch={handleSearch} />
      </header>

      <main>
        {loading && (
          <div className="status-message">
            Loading weather information...
          </div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        {!loading && !error && weather && (
          <div className="weather-dashboard">
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Weather data provided by OpenWeatherMap</p>
        <p>COMP3123 — Lab Test 2</p>
      </footer>
    </div>
  );
}

export default App;