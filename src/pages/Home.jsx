import React, { useState, useEffect, useMemo, useCallback } from 'react'; // Dodano useMemo, useCallback
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit, toggleFavorite } from '../store/weatherSlice';
import { getCurrentWeather } from '../services/weatherService';

const DEFAULT_CITIES = ['Warszawa', 'Kraków', 'Wrocław', 'Gdańsk', 'Poznań'];

export const Home = () => {
  const dispatch = useDispatch();
  const { unit, favorites } = useSelector((state) => state.weather);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [weatherData, setWeatherData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      const citiesToFetch = [...new Set([...DEFAULT_CITIES, ...favorites])];

      const promises = citiesToFetch.map(city => getCurrentWeather(city));
      const results = await Promise.all(promises);
      
      const validResults = results.filter(data => data !== null);
      setWeatherData(validResults);
    };

    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 


  const sortedCities = useMemo(() => {
    return [...weatherData].sort((a, b) => {
      const isAFav = favorites.includes(a.name);
      const isBFav = favorites.includes(b.name);
      // Jeśli a jest ulubione, a b nie -> a idzie do góry (-1)
      if (isAFav && !isBFav) return -1;
      if (!isAFav && isBFav) return 1;
      return 0;
    });
  }, [weatherData, favorites]);

  const handleSearch = useCallback(async (e) => {
    if (e.key === 'Enter') {
      if (!searchTerm.trim()) return;
      setError(null);

      const alreadyExists = weatherData.some(
        city => city.name.toLowerCase() === searchTerm.toLowerCase()
      );

      if (alreadyExists) {
        setError('To miasto jest już na liście!');
        return;
      }

      const data = await getCurrentWeather(searchTerm);

      if (data) {
        setWeatherData(prev => [data, ...prev]);
        setSearchTerm('');
      } else {
        setError('Nie znaleziono takiego miasta.');
      }
    }
  }, [searchTerm, weatherData]);

  const getTemperature = useCallback((tempC) => {
    if (unit === 'F') return Math.round((tempC * 1.8) + 32);
    return Math.round(tempC);
  }, [unit]);

  const mapIcon = (apiIconCode) => {
    const mapping = {
      '01d': 'sunny', '01n': 'clear_night', '02d': 'partly_cloudy_day',
      '02n': 'partly_cloudy_night', '03d': 'cloud', '03n': 'cloud',
      '04d': 'cloud', '04n': 'cloud', '09d': 'rainy', '10d': 'rainy_snow',
      '11d': 'thunderstorm', '13d': 'weather_snowy', '50d': 'foggy',
    };
    return mapping[apiIconCode] || 'cloud'; 
  };

  return (
    <div className="min-h-screen p-6 max-w-md mx-auto pb-28">
      
      <div className="flex items-center justify-between mb-8 pt-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-500 icon-glow" style={{ fontSize: '32px' }}>
            cloud
          </span>
          <h1 className="text-2xl font-bold tracking-wide uppercase">POGODA</h1>
        </div>
        
        <button 
          onClick={() => dispatch(toggleUnit())} 
          className="glass-panel w-12 h-12 rounded-full flex items-center justify-center active:scale-95 transition hover:bg-white/10"
        >
           <span className="text-xl font-bold text-white">°{unit}</span>
        </button>
      </div>

      <div className="flex flex-col mb-8 gap-2">
        <div className={`glass-panel p-2 rounded-2xl flex items-center gap-3 px-4 ${error ? 'border-red-500/50' : ''}`}>
          <span className="material-symbols-outlined text-gray-400">add_location</span>
          <input 
            type="text"
            placeholder="Wpisz miasto i wciśnij Enter..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-transparent w-full text-white placeholder-gray-500 focus:outline-none"
          />
        </div>
        {error && <p className="text-red-400 text-sm ml-2">{error}</p>}
      </div>

      <div className="grid gap-4">
        {}
        {sortedCities.map((city) => {
          const isFav = favorites.includes(city.name);

          return (
            <div key={city.id} className="relative group animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(toggleFavorite(city.name));
                }}
                className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition"
              >
                <span 
                  className={`material-symbols-outlined transition-all ${isFav ? 'text-yellow-400 fill-current' : 'text-gray-500'}`}
                  style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
                >
                  star
                </span>
              </button>

              <Link to={`/city/${city.name}`}>
                <div className="glass-panel p-5 rounded-3xl flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer border-l-4 border-l-transparent hover:border-l-blue-500">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-4xl text-blue-400 group-hover:icon-glow transition-all">
                      {mapIcon(city.weather[0].icon)}
                    </span>
                    <div>
                      <h2 className="text-xl font-bold">{city.name}</h2>
                      <p className="text-sm text-gray-400 capitalized">
                        {city.weather[0].description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right mt-6">
                    <span className="text-4xl font-light text-neon">
                        {getTemperature(city.main.temp)}°
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};
