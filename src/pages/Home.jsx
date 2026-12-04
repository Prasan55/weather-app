import { useEffect, useState } from 'react';
import { getCurrentWeather, describeWeather, weatherSymbol } from '../services/weatherApi.js';

const CITIES = [
  { name: 'Kathmandu', country: 'Nepal', latitude: 27.7172, longitude: 85.3240 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276 },
  { name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060 },
  { name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 }
];

export default function Home() {
  const [cityName, setCityName] = useState('Kathmandu');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshIndex, setRefreshIndex] = useState(0);
  const selectedCity = CITIES.find(city => city.name === cityName) || CITIES[0];

  useEffect(() => {
    let cancelled = false;
    async function loadWeather() {
      setLoading(true);
      setError('');
      try {
        const result = await getCurrentWeather(selectedCity);
        if (!cancelled) setWeather(result);
      } catch {
        if (!cancelled) setError('Weather data could not be loaded. Check your connection and try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadWeather();
    return () => { cancelled = true; };
  }, [cityName, refreshIndex]);

  const temperature = weather?.temperature_2m;
  const displayTemperature = temperature == null ? '—' : `${Math.round(temperature)}°C`;

  return <section className="weather-page">
    <div className="page-heading"><div><p className="eyebrow">YOUR DAILY WEATHER</p><h1>Weather, at a glance.</h1><p className="muted">Current conditions from cities around the world.</p></div>
      <label className="city-picker">Choose a city<select value={cityName} onChange={event => setCityName(event.target.value)}>
        {CITIES.map(city => <option key={city.name} value={city.name}>{city.name}, {city.country}</option>)}
      </select></label>
    </div>
    <div className="weather-card">
      <div className="weather-card-top"><div><p className="eyebrow">CURRENT WEATHER</p><h2>{selectedCity.name}</h2><p className="muted">{selectedCity.country}</p></div><div className="weather-icon" aria-hidden="true">{weather ? weatherSymbol(weather.weather_code) : '🌤️'}</div></div>
      {loading ? <div className="feedback" role="status">Loading current weather…</div> : error ? <div className="feedback error" role="alert">{error}<button className="text-button" onClick={() => setRefreshIndex(current => current + 1)}>Try again</button></div> : <>
        <div className="temperature">{displayTemperature}</div><p className="condition">{describeWeather(weather.weather_code)}</p>
        <div className="metrics"><div className="metric"><span className="metric-icon">💧</span><div><span className="metric-label">Humidity</span><strong>{weather.relative_humidity_2m}%</strong></div></div>
          <div className="metric"><span className="metric-icon">🌡️</span><div><span className="metric-label">Feels like</span><strong>{Math.round(weather.apparent_temperature)}°C</strong></div></div>
          <div className="metric"><span className="metric-icon">💨</span><div><span className="metric-label">Wind speed</span><strong>{Math.round(weather.wind_speed_10m)} km/h</strong></div></div></div>
        <p className="updated">Observation time: {weather.time?.replace('T', ' ') || '—'} (local)</p>
      </>}
    </div>
    <p className="api-note">Weather values are supplied by Open-Meteo and may vary as forecasts update.</p>
  </section>;
}
