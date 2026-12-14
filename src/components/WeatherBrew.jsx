import { useState, useEffect } from 'react';

const QUICK_CITIES = [
  { name: 'Jodhpur', region: 'Rajasthan, India', lat: 26.2389, lon: 73.0243, elevation: 231 },
  { name: 'Guwahati', region: 'Assam, India', lat: 26.1445, lon: 91.7362, elevation: 55 },
  { name: 'Bengaluru', region: 'Karnataka, India', lat: 12.9716, lon: 77.5946, elevation: 920 },
  { name: 'Mumbai', region: 'Maharashtra, India', lat: 19.076, lon: 72.8777, elevation: 14 },
  { name: 'Manali', region: 'Himachal Pradesh, India', lat: 32.2432, lon: 77.1892, elevation: 2050 },
];

function getBrewingPhysics(temp, humidity, weatherCode, elevation = 0) {
  const isRaining =
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82) ||
    weatherCode >= 95;

  const isHighAltitude = elevation >= 1500;
  const boilingPoint = Math.round(100 - elevation / 300);

  if (temp >= 32) {
    return {
      vibe: 'Peak Heat • Flash-Chilled Extraction',
      recommendedDrink: 'Japanese Iced Pour-Over (Flash Brew)',
      physicsTitle: 'Why Hot Brew Over Ice Beats Cold Brew Today',
      physicsExplanation:
        'High temperatures evaporate delicate floral aromatics fast. Brewing hot coffee directly onto ice locks in bright acids and sweetness without the flat, oxidized taste of 16-hour cold brew.',
      adjustments: [
        'Use 40% ice + 60% hot water (e.g., 15g coffee, 150ml hot water brewed directly over 100g ice).',
        'Grind 1 notch finer than usual so the smaller volume of hot water extracts fully.',
        'Pre-chill your serving glass so ice melts slower.',
      ],
    };
  }

  if (humidity >= 72 || isRaining) {
    return {
      vibe: isRaining ? 'Monsoon / Rain • Moisture Control' : 'High Humidity • Staling Alert',
      recommendedDrink: 'Hot Moka Pot or Spiced South Indian Filter',
      physicsTitle: 'How Humidity Changes Coffee Chemistry',
      physicsExplanation: `At ${humidity}% humidity, roasted coffee beans act like sponges—absorbing airborne moisture in minutes, which causes clumping and flat extraction.`,
      adjustments: [
        'Grind only the exact grams you need right before brewing; never leave ground coffee exposed.',
        'Coarsen your grind slightly if shots/drips taste muddy due to humid air clumping.',
        'Store bean bags in an airtight jar away from steam or kitchen windows.',
      ],
    };
  }

  if (temp <= 16 || isHighAltitude) {
    return {
      vibe: isHighAltitude
        ? `High Altitude (~${boilingPoint}°C Boiling Point)`
        : 'Cold Air • Thermal Retention',
      recommendedDrink: 'Full-Bodied French Press or Velvety Flat White',
      physicsTitle: isHighAltitude
        ? `Water Boils at ~${boilingPoint}°C Here`
        : 'Preventing Cold-Air Under-Extraction',
      physicsExplanation: isHighAltitude
        ? `At ${Math.round(elevation)}m elevation, lower air pressure drops water's boiling point to ~${boilingPoint}°C—which can under-extract dense light roasts.`
        : 'Cold ambient air cools your kettle, mug, and brew slurry rapidly—dropping extraction temperature below 90°C and leaving coffee tasting sour or thin.',
      adjustments: [
        'Pre-warm your French Press or mug with hot water for 30 seconds before brewing.',
        'Steep 30–45 seconds longer (4:30 instead of 4:00) to compensate for lower thermal energy.',
        'Use medium-dark beans—they extract soluble sugars more easily than dense light roasts.',
      ],
    };
  }

  return {
    vibe: 'Optimal Brewing Window • Peak Clarity',
    recommendedDrink: 'Classic V60 Pour-Over or Cortado',
    physicsTitle: 'Balanced Temperature & Air Moisture',
    physicsExplanation: `At ${temp}°C and ${humidity}% humidity, thermal drop-off is minimal and dry beans grind cleanly with uniform particle size.`,
    adjustments: [
      'Stick to the golden 1:16 ratio (15g coffee to 240ml water at 93°C).',
      'Great day to brew single-origin light or medium roasts to taste subtle fruit/nut notes.',
      'Bloom grounds for 35 seconds with 30ml water to release trapped CO₂.',
    ],
  };
}

function WeatherBrew({ setActiveTab }) {
  const [selectedCity, setSelectedCity] = useState(QUICK_CITIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const [weather, setWeather] = useState({
    temp: 24,
    humidity: 45,
    weatherCode: 0,
    isFallback: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&current=temperature_2m,relative_humidity_2m,weather_code`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('Weather API failed');
        const data = await res.json();

        setWeather({
          temp: Math.round(data.current.temperature_2m),
          humidity: Math.round(data.current.relative_humidity_2m),
          weatherCode: data.current.weather_code,
          isFallback: false,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setWeather({
            temp: 24,
            humidity: 50,
            weatherCode: 0,
            isFallback: true,
          });
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
    return () => controller.abort();
  }, [selectedCity]);

  const handleCitySearch = async (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setSearching(true);
    setSearchError('');
    setSearchResults([]);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmed
      )}&count=5&language=en&format=json`;
      const res = await fetch(geoUrl);
      if (!res.ok) throw new Error('City lookup failed');
      const data = await res.json();

      if (!data.results || data.results.length === 0) {
        setSearchError(`No city found matching "${trimmed}". Try a nearby major city.`);
        return;
      }

      const formatted = data.results.map((item) => ({
        id: item.id,
        name: item.name,
        region: [item.admin1, item.country].filter(Boolean).join(', '),
        lat: item.latitude,
        lon: item.longitude,
        elevation: item.elevation ?? 0,
      }));

      setSelectedCity(formatted[0]);
      setSearchResults(formatted.length > 1 ? formatted : []);
    } catch {
      setSearchError('Unable to reach city search right now. Check your connection.');
    } finally {
      setSearching(false);
    }
  };

  const handleSelectSearchResult = (cityObj) => {
    setSelectedCity(cityObj);
    setSearchResults([]);
    setSearchQuery('');
  };

  const physics = getBrewingPhysics(
    weather.temp,
    weather.humidity,
    weather.weatherCode,
    selectedCity.elevation
  );

  return (
    <section className="p-3 p-sm-4 p-md-5 rounded-4 surface-panel border border-coffee shadow-sm">
      <div className="mb-4">
        {/* <span className="badge rounded-pill px-3 py-2 mb-2 font-monospace bg-coffee-tint border border-coffee">
          LIVE GEOCODING + WEATHER API
        </span> */}
        <h1 className="h2 fw-bold mb-1">Weather &amp; Extraction Lab</h1>
        <p className="text-body-secondary mb-0">
          Search any city worldwide to dial in coffee grind, steep time, and bean storage for local temperature, humidity, and altitude.
        </p>
      </div>

      <form onSubmit={handleCitySearch} className="mb-3">
        <div className="input-group">
          <input
            type="text"
            className="form-control bg-body border-coffee"
            placeholder="Search any city (e.g., Tokyo, London, Shillong, New York, Leh)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search city name"
          />
          <button
            type="submit"
            className="btn btn-coffee px-4 fw-semibold"
            disabled={searching || !searchQuery.trim()}
          >
            {searching ? 'Searching...' : 'Search City'}
          </button>
        </div>
      </form>

      {searchError && (
        <div className="alert alert-warning py-2 px-3 small rounded-3 mb-3" role="alert">
          {searchError}
        </div>
      )}

      {searchResults.length > 1 && (
        <div className="p-2 px-3 rounded-3 bg-body border border-coffee mb-3">
          <div className="small font-monospace text-body-secondary mb-2">
            MULTIPLE MATCHES FOUND — PICK EXACT LOCATION:
          </div>
          <div className="d-flex flex-wrap gap-2">
            {searchResults.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => handleSelectSearchResult(res)}
                className={`btn btn-sm rounded-pill px-3 ${
                  selectedCity.lat === res.lat && selectedCity.lon === res.lon
                    ? 'btn-coffee'
                    : 'btn-outline-secondary'
                }`}
              >
                {res.name} ({res.region})
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
        <span className="small font-monospace text-body-secondary me-1">QUICK CITIES:</span>
        {QUICK_CITIES.map((city) => {
          const active = selectedCity.name === city.name && selectedCity.lat === city.lat;
          return (
            <button
              key={city.name}
              type="button"
              onClick={() => {
                setSelectedCity(city);
                setSearchResults([]);
                setSearchError('');
              }}
              className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                active ? 'btn-coffee shadow-sm' : 'btn-outline-secondary'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3 mb-3 border-bottom">
        <div>
          <span className="small font-monospace text-coffee text-uppercase fw-bold d-block">
            ACTIVE LOCATION
          </span>
          <h2 className="h4 fw-bold mb-0">
            {selectedCity.name}
            {selectedCity.region ? (
              <span className="fw-normal fs-6 text-body-secondary"> • {selectedCity.region}</span>
            ) : null}
          </h2>
        </div>
        <span className="badge rounded-pill px-3 py-2 font-monospace bg-body border border-coffee text-body">
          Elevation: {Math.round(selectedCity.elevation || 0)}m
        </span>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-4">
          <div className="p-3 rounded-4 bg-body border border-coffee h-100">
            <div className="small font-monospace text-body-secondary">AMBIENT TEMP</div>
            <div className="h3 fw-bold mb-0 text-coffee">
              {loading ? '...' : `${weather.temp}°C`}
            </div>
            <div className="small text-body-secondary">Live 2m air temp</div>
          </div>
        </div>

        <div className="col-6 col-md-4">
          <div className="p-3 rounded-4 bg-body border border-coffee h-100">
            <div className="small font-monospace text-body-secondary">HUMIDITY</div>
            <div className="h3 fw-bold mb-0 text-coffee">
              {loading ? '...' : `${weather.humidity}%`}
            </div>
            <div className="small text-body-secondary">
              {weather.humidity >= 72 ? 'High moisture absorption' : 'Stable bean storage'}
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="p-3 rounded-4 bg-body border border-coffee h-100">
            <div className="small font-monospace text-body-secondary">TODAY'S IDEAL CUP</div>
            <div className="fw-bold fs-6 mt-1">{physics.recommendedDrink}</div>
            <div className="small text-body-secondary">{physics.vibe}</div>
          </div>
        </div>
      </div>

      <div className="p-3 p-md-4 rounded-4 bg-coffee-tint border border-coffee">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
          <h4 className="fw-bold mb-0">{physics.physicsTitle}</h4>
          {weather.isFallback && (
            <span className="badge bg-secondary font-monospace">Offline Fallback Data</span>
          )}
        </div>

        <p className="text-body-secondary small mb-3">{physics.physicsExplanation}</p>

        <h6 className="font-monospace text-coffee text-uppercase fw-bold small mb-2">
          Dial-In Adjustments for {selectedCity.name} Right Now:
        </h6>
        <ul className="mb-3 ps-3">
          {physics.adjustments.map((tip, idx) => (
            <li key={idx} className="mb-2 fw-medium">
              {tip}
            </li>
          ))}
        </ul>

        {setActiveTab && (
          <div className="d-flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('recipes')}
              className="btn btn-sm btn-coffee rounded-pill px-3"
            >
              Brew This Recipe &rarr;
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('brewing')}
              className="btn btn-sm btn-outline-secondary rounded-pill px-3"
            >
              Open Brew Timer &amp; Ratios
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default WeatherBrew;