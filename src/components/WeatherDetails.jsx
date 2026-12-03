function WeatherDetails({ weather }) {
    function formatTime(timestamp) {
      return new Date(
        (timestamp + weather.timezone) * 1000
      ).toLocaleTimeString('en-CA', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'UTC'
      });
    }
  
    const details = [
      {
        label: 'Humidity',
        value: `${weather.main.humidity}%`
      },
      {
        label: 'Wind Speed',
        value: `${(weather.wind.speed * 3.6).toFixed(1)} km/h`
      },
      {
        label: 'Pressure',
        value: `${weather.main.pressure} hPa`
      },
      {
        label: 'Visibility',
        value: `${(weather.visibility / 1000).toFixed(1)} km`
      },
      {
        label: 'Cloud Cover',
        value: `${weather.clouds.all}%`
      },
      {
        label: 'Wind Direction',
        value: `${weather.wind.deg}°`
      },
      {
        label: 'Sunrise',
        value: formatTime(weather.sys.sunrise)
      },
      {
        label: 'Sunset',
        value: formatTime(weather.sys.sunset)
      },
      {
        label: 'Latitude',
        value: weather.coord.lat.toFixed(2)
      },
      {
        label: 'Longitude',
        value: weather.coord.lon.toFixed(2)
      }
    ];
  
    return (
      <section className="weather-details">
        <h2>Weather Details</h2>
  
        <div className="details-grid">
          {details.map(detail => (
            <div className="detail-card" key={detail.label}>
              <p>{detail.label}</p>
              <h3>{detail.value}</h3>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default WeatherDetails;