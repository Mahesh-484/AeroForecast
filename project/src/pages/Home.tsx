import React, { useState, useEffect } from 'react';
import { Search, MapPin, ThermometerSun, Wind, Droplets } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import Navigation from '../components/Navigation';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const indianCities = [
  { name: 'Hyderabad', area: 'Gachibowli', state: 'Telangana', temp: 32, weather: 'Mostly Sunny', humidity: 65, windSpeed: 12, lat: 17.4435, lng: 78.3772 },
  { name: 'Hyderabad', area: 'Hi-Tech City', state: 'Telangana', temp: 31, weather: 'Clear Sky', humidity: 62, windSpeed: 10, lat: 17.4456, lng: 78.3801 },
  { name: 'Hyderabad', area: 'Banjara Hills', state: 'Telangana', temp: 32, weather: 'Sunny', humidity: 60, windSpeed: 11, lat: 17.4156, lng: 78.4347 },
  { name: 'Hyderabad', area: 'Jubilee Hills', state: 'Telangana', temp: 31, weather: 'Clear', humidity: 63, windSpeed: 9, lat: 17.4239, lng: 78.4075 },
  { name: 'Hyderabad', area: 'Secunderabad', state: 'Telangana', temp: 33, weather: 'Mostly Sunny', humidity: 58, windSpeed: 14, lat: 17.4399, lng: 78.4983 },
  { name: 'Hyderabad', area: 'Madhapur', state: 'Telangana', temp: 31, weather: 'Clear Sky', humidity: 64, windSpeed: 11, lat: 17.4484, lng: 78.3908 },
  { name: 'Hyderabad', area: 'Kukatpally', state: 'Telangana', temp: 32, weather: 'Sunny', humidity: 61, windSpeed: 13, lat: 17.4849, lng: 78.4138 },
  { name: 'Hyderabad', area: 'Ameerpet', state: 'Telangana', temp: 32, weather: 'Clear', humidity: 59, windSpeed: 12, lat: 17.4374, lng: 78.4487 },
  { name: 'Hyderabad', area: 'Begumpet', state: 'Telangana', temp: 31, weather: 'Mostly Clear', humidity: 66, windSpeed: 10, lat: 17.4444, lng: 78.4667 },
  { name: 'Hyderabad', area: 'Mehdipatnam', state: 'Telangana', temp: 33, weather: 'Sunny', humidity: 57, windSpeed: 15, lat: 17.3933, lng: 78.4311 },
  { name: 'Hyderabad', area: 'Dilsukhnagar', state: 'Telangana', temp: 32, weather: 'Clear Sky', humidity: 63, windSpeed: 11, lat: 17.3686, lng: 78.5242 },
  { name: 'Hyderabad', area: 'LB Nagar', state: 'Telangana', temp: 32, weather: 'Mostly Sunny', humidity: 62, windSpeed: 12, lat: 17.3457, lng: 78.5477 },
  { name: 'Mumbai', state: 'Maharashtra', temp: 31, weather: 'Humid', humidity: 75, windSpeed: 18, lat: 19.0760, lng: 72.8777 },
  { name: 'Delhi', state: 'Delhi', temp: 28, weather: 'Clear Sky', humidity: 55, windSpeed: 16, lat: 28.6139, lng: 77.2090 },
  { name: 'Bangalore', state: 'Karnataka', temp: 27, weather: 'Partly Cloudy', humidity: 68, windSpeed: 14, lat: 12.9716, lng: 77.5946 },
  { name: 'Chennai', state: 'Tamil Nadu', temp: 30, weather: 'Sunny', humidity: 70, windSpeed: 15, lat: 13.0827, lng: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', temp: 29, weather: 'Scattered Clouds', humidity: 72, windSpeed: 13, lat: 22.5726, lng: 88.3639 },
  { name: 'Pune', state: 'Maharashtra', temp: 28, weather: 'Clear', humidity: 65, windSpeed: 12, lat: 18.5204, lng: 73.8567 },
  { name: 'Ahmedabad', state: 'Gujarat', temp: 33, weather: 'Hot', humidity: 58, windSpeed: 17, lat: 23.0225, lng: 72.5714 }
];

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(indianCities[0]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredCities = indianCities.filter(city =>
    (city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (city.area?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCitySelect = (city: typeof indianCities[0]) => {
    setSelectedCity(city);
    setSearchQuery('');
    setShowResults(false);
  };

  const getWeatherBackground = (weather: string, temp: number) => {
    if (weather.toLowerCase().includes('sunny')) {
      return 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20';
    }
    if (weather.toLowerCase().includes('cloud')) {
      return 'bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900/20 dark:to-blue-900/20';
    }
    if (weather.toLowerCase().includes('clear')) {
      return 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20';
    }
    if (temp >= 30) {
      return 'bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20';
    }
    return 'bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20';
  };

  const getWeatherColor = (temp: number) => {
    if (temp >= 35) return 'text-red-600 dark:text-red-400';
    if (temp >= 30) return 'text-orange-500 dark:text-orange-400';
    if (temp >= 25) return 'text-yellow-500 dark:text-yellow-400';
    return 'text-blue-500 dark:text-blue-400';
  };

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`card dark:bg-gray-800/50 ${getWeatherBackground(selectedCity.weather, selectedCity.temp)}`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Current Weather</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  {currentTime.toLocaleDateString('en-IN', { 
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-gray-500 dark:text-gray-400">
                  {currentTime.toLocaleTimeString('en-IN')}
                </p>
              </div>
              <ThermometerSun size={32} className="text-blue-700 dark:text-blue-400" />
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <MapPin className="text-blue-700 dark:text-blue-400" />
                <span className="text-gray-700 dark:text-gray-200">
                  {selectedCity.area 
                    ? `${selectedCity.area}, ${selectedCity.name}`
                    : `${selectedCity.name}`}, {selectedCity.state}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-6xl font-bold ${getWeatherColor(selectedCity.temp)}`}>
                    {selectedCity.temp}°C
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">{selectedCity.weather}</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Droplets size={20} />
                    <span>Humidity: {selectedCity.humidity}%</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Wind size={20} />
                    <span>Wind: {selectedCity.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card dark:bg-gray-800">
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search cities or areas in India..."
                  className="input-field pl-10 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowResults(true);
                  }}
                  onFocus={() => setShowResults(true)}
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                
                {showResults && searchQuery && (
                  <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 rounded-lg shadow-lg max-h-60 overflow-auto">
                    {filteredCities.length > 0 ? (
                      filteredCities.map((city, index) => (
                        <div
                          key={index}
                          className="p-3 hover:bg-blue-50 dark:hover:bg-gray-600 cursor-pointer flex items-center justify-between"
                          onClick={() => handleCitySelect(city)}
                        >
                          <div>
                            <div className="font-medium dark:text-white">
                              {city.area 
                                ? `${city.area}, ${city.name}`
                                : city.name}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">{city.state}</div>
                          </div>
                          <div className={`font-semibold ${getWeatherColor(city.temp)}`}>{city.temp}°C</div>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 text-gray-600 dark:text-gray-300">No locations found</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="h-[300px] rounded-lg overflow-hidden">
              <MapContainer
                center={[selectedCity.lat, selectedCity.lng]}
                zoom={12}
                style={{ height: '100%', width: '100%' }}
                key={`${selectedCity.lat}-${selectedCity.lng}`}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[selectedCity.lat, selectedCity.lng]} icon={customIcon}>
                  <Popup>
                    {selectedCity.area 
                      ? `${selectedCity.area}, ${selectedCity.name}`
                      : selectedCity.name}
                    <br />
                    Temperature: {selectedCity.temp}°C
                    <br />
                    Weather: {selectedCity.weather}
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}