function WeatherCard({ weather }) {
    const condition = weather.weather[0];
  
    const localDate = new Date(
      (weather.dt + weather.timezone) * 1000
    ).toLocaleDateString('en-CA', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
  
    return (
      <section className="weather-card">
        <div className="location">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>{localDate}</p>
        </div>
  
        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
          alt={condition.description}
        />
  
        <h1 className="temperature">
          {Math.round(weather.main.temp)}°C
        </h1>
  
        <h3 className="condition">{condition.description}</h3>
  
        <p>Feels like {Math.round(weather.main.feels_like)}°C</p>
  
        <div className="temperature-range">
          <span>Low: {Math.round(weather.main.temp_min)}°C</span>
          <span>High: {Math.round(weather.main.temp_max)}°C</span>
        </div>
      </section>
    );
  }
  
  export default WeatherCard;