import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/weatherSlice';
import { getCurrentWeather, getForecast } from '../services/weatherService';

export const CityDetails = () => {
  const { cityName } = useParams();
  const dispatch = useDispatch();
  
  const { unit, favorites } = useSelector((state) => state.weather);
  
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  const isFav = weather ? favorites.includes(weather.name) : false;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      const [currentData, forecastData] = await Promise.all([
        getCurrentWeather(cityName),
        getForecast(cityName)
      ]);

      if (currentData) setWeather(currentData);
      
      if (forecastData) {
        const dailyData = forecastData.list.filter(reading => 
          reading.dt_txt.includes("12:00:00")
        );
        setForecast(dailyData);
      }
      
      setLoading(false);
    };

    fetchData();
  }, [cityName]);

  const getTemperature = (tempC) => {
    if (unit === 'F') return Math.round((tempC * 1.8) + 32);
    return Math.round(tempC);
  };

  const getIcon = (code) => {
    if (!code) return 'cloud';
    if (code.includes('01')) return 'sunny';
    if (code.includes('02')) return 'partly_cloudy_day';
    if (code.includes('03') || code.includes('04')) return 'cloud';
    if (code.includes('09') || code.includes('10')) return 'rainy';
    if (code.includes('11')) return 'thunderstorm';
    if (code.includes('13')) return 'weather_snowy';
    return 'cloud';
  };

  const getWindDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
  };

  const getPrecipitationVolume = (data) => {
    if (data.rain && data.rain['1h']) return `${data.rain['1h']} mm`;
    if (data.snow && data.snow['1h']) return `${data.snow['1h']} mm`;
    return '0 mm';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
        <span className="material-symbols-outlined animate-spin text-4xl text-blue-500">
          progress_activity
        </span>
      </div>
    );
  }

  if (!weather) return <div className="text-white text-center mt-20">Nie znaleziono miasta...</div>;

  return (
    <div className="min-h-screen p-4 pb-28 gap-6 max-w-md mx-auto flex flex-col relative z-10">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2 text-white/90">
          <Link to="/">
            <button className="flex items-center justify-center w-10 h-10 rounded-full glass-panel active:scale-95 transition-transform hover:bg-white/5">
                <span className="material-symbols-outlined text-white">arrow_back</span>
            </button>
          </Link>
          <span className="material-symbols-outlined icon-glow text-blue-500 text-2xl ml-2">location_on</span>
          <h2 className="text-lg font-bold tracking-wide uppercase">{weather.name}</h2>
        </div>

        <button 
          onClick={() => dispatch(toggleFavorite(weather.name))}
          className="flex items-center justify-center w-10 h-10 rounded-full glass-panel active:scale-95 transition-transform hover:bg-white/5"
        >
           <span 
              className={`material-symbols-outlined transition-all ${isFav ? 'text-yellow-400' : 'text-gray-400'}`}
              style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
           >
              star
           </span>
        </button>
      </div>

      {/* Główna Karta */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden shadow-[0_0_10px_rgba(37,140,244,0.3)] border-blue-500/20">
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-blue-500/20 rounded-full blur-[80px]"></div>
        <div className="flex flex-col items-center justify-center text-center relative z-10 py-4">
          <div className="flex flex-col items-center mb-2">
            <span className="text-blue-400 text-sm font-medium tracking-[0.2em] uppercase mb-1">Teraz</span>
            <span className="material-symbols-outlined icon-glow text-white text-[80px] mb-2">
                {getIcon(weather.weather[0].icon)}
            </span>
          </div>
          <h1 className="text-8xl font-light text-white tracking-tighter text-neon">
            {getTemperature(weather.main.temp)}°
          </h1>
          <p className="text-xl text-white/90 font-medium mt-2 tracking-wide capitalize">
            {weather.weather[0].description}
          </p>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2 gap-3">
        
        {/* 1. Wiatr (Prędkość + Kierunek strzałką) */}
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
            <div className="flex flex-col">
                <p className="text-xs text-white/50 uppercase tracking-wider">Wiatr</p>
                <p className="text-lg font-bold text-white">{Math.round(weather.wind.speed)} km/h</p>
                <p className="text-xs text-blue-300">{getWindDirection(weather.wind.deg)}</p>
            </div>
            {/* Strzałka obracająca się zgodnie z kierunkiem wiatru */}
            <span 
                className="material-symbols-outlined text-3xl text-blue-500" 
                style={{ transform: `rotate(${weather.wind.deg}deg)` }}
            >
                navigation
            </span>
        </div>

        {/* 2. Wilgotność */}
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
             <div className="flex flex-col">
                <p className="text-xs text-white/50 uppercase tracking-wider">Wilgotność</p>
                <p className="text-lg font-bold text-white">{weather.main.humidity}%</p>
             </div>
             <span className="material-symbols-outlined text-3xl text-blue-400">humidity_percentage</span>
        </div>

        {/* 3. Zachmurzenie (Wymóg: stopień zachmurzenia) */}
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
             <div className="flex flex-col">
                <p className="text-xs text-white/50 uppercase tracking-wider">Chmury</p>
                <p className="text-lg font-bold text-white">{weather.clouds.all}%</p>
             </div>
             <span className="material-symbols-outlined text-3xl text-gray-400">cloud</span>
        </div>

        {/* 4. Opady (Wymóg: ilość w mm) */}
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
             <div className="flex flex-col">
                <p className="text-xs text-white/50 uppercase tracking-wider">Opady (1h)</p>
                <p className="text-lg font-bold text-white">{getPrecipitationVolume(weather)}</p>
             </div>
             <span className="material-symbols-outlined text-3xl text-blue-300">rainy</span>
        </div>

        {/* 5. Ciśnienie */}
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between col-span-2">
             <div className="flex flex-col">
                <p className="text-xs text-white/50 uppercase tracking-wider">Ciśnienie</p>
                <p className="text-lg font-bold text-white">{weather.main.pressure} hPa</p>
             </div>
             <span className="material-symbols-outlined text-3xl text-green-400">compress</span>
        </div>
      </div>
      
      {/* Prognoza 5-dniowa */}
      <div className="flex flex-col gap-4">
         <h3 className="text-white text-xl font-bold px-1 flex items-center gap-2">
            <span className="w-1 h-5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(37,140,244,0.8)]"></span>
            Prognoza na 5 dni
         </h3>
         
         <div className="flex flex-col gap-3">
            {forecast.map((day) => {
                const date = new Date(day.dt * 1000);
                const dayName = date.toLocaleDateString('pl-PL', { weekday: 'short' });
                const rainChance = Math.round(day.pop * 100);

                return (
                    <div key={day.dt} className="glass-panel p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4 w-28">
                            <span className="material-symbols-outlined text-white">
                                {getIcon(day.weather[0].icon)}
                            </span>
                            <p className="text-white font-medium capitalize">{dayName}</p>
                        </div>
                        
                        <div className="flex items-center gap-1 text-blue-300 w-16" title="Szansa na opady">
                            <span className="material-symbols-outlined text-sm">water_drop</span>
                            <span className="text-sm font-bold">{rainChance}%</span>
                        </div>

                        <div className="flex-1 px-4 hidden sm:block">
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-1/2 rounded-full opacity-50"></div>
                            </div>
                        </div>
                        <span className="text-white/80 font-bold text-xl">
                            {getTemperature(day.main.temp)}°
                        </span>
                    </div>
                );
            })}
         </div>
      </div>
    </div>
  );
};
