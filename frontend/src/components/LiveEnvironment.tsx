// In src/components/LiveEnvironment.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Wind, Droplet, Sun, Cloud, MapPin } from 'lucide-react';
import { usePrivacy } from '../contexts/PrivacyContext';

// Get the API key from the .env file
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const AQI_API_URL = 'http://127.0.0.1:8000/api/city/aqi';

interface LiveEnvironmentProps {
  onWeatherDataLoaded: (weather: any) => void;
  onLocationLoaded?: (location: { lat: number; lng: number }) => void;
}

export function LiveEnvironment({ onWeatherDataLoaded, onLocationLoaded }: LiveEnvironmentProps) {
  const { canUseLocation } = usePrivacy();
  const [weather, setWeather] = useState<any>(null);
  const [aqi, setAqi] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      // Check privacy settings before accessing location
      if (!canUseLocation()) {
        setLocationError('Location tracking is disabled in privacy settings.');
        setLoading(false);
        return;
      }

      // Get user's current location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;

            setLocation({ lat: userLat, lng: userLng });

            // Notify parent component of location
            if (onLocationLoaded) {
              onLocationLoaded({ lat: userLat, lng: userLng });
            }

            try {
              // Build weather API URL with user's location
              const weatherApiUrl = `https://weather.googleapis.com/v1/currentConditions:lookup?key=${GOOGLE_MAPS_API_KEY}&location.latitude=${userLat}&location.longitude=${userLng}&languageCode=en`;

              // Fetch both in parallel
              const [weatherRes, aqiRes] = await Promise.all([
                axios.get(weatherApiUrl),
                axios.get(AQI_API_URL)
              ]);

              setWeather(weatherRes.data);
              setAqi(aqiRes.data);
              onWeatherDataLoaded(weatherRes.data); // Send full weather object to App
            } catch (error) {
              console.error('Failed to fetch environmental data:', error);
            } finally {
              setLoading(false);
            }
          },
          (error) => {
            console.error('Geolocation error:', error);
            setLocationError('Unable to get your location. Please enable location services.');
            setLoading(false);
          }
        );
      } else {
        setLocationError('Geolocation is not supported by your browser.');
        setLoading(false);
      }
    }
    fetchData();
  }, [onWeatherDataLoaded, onLocationLoaded]);

  const getWeatherIcon = (weatherType: string) => {
    const type = weatherType.toLowerCase();
    if (type.includes('cloud')) return <Cloud className="w-8 h-8 text-gray-500" />;
    if (type.includes('clear')) return <Sun className="w-8 h-8 text-yellow-500" />;
    return <Sun className="w-8 h-8 text-yellow-500" />;
  };

  if (loading) {
    return (
      <div>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">Live Environment</h3>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="animate-pulse text-gray-400">Getting your location...</div>
        </div>
      </div>
    );
  }

  if (locationError) {
    return (
      <div>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">Live Environment</h3>
        </div>
        <div className="text-red-600 text-sm">{locationError}</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Live Environment
        </h3>
      </div>
      <div className="space-y-4">
        {aqi && (
          <div>
            <p className="text-sm font-semibold text-gray-400">Air Quality</p>
            <p className="text-2xl font-bold text-white">{aqi.aqi}</p>
            <p className="text-sm text-gray-400">{aqi.status}</p>
          </div>
        )}

        {weather && (
          <div>
            <div className="flex items-center gap-2">
              {getWeatherIcon(weather.weatherCondition?.type || '')}
              <div>
                <p className="text-sm font-semibold text-gray-400">Weather</p>
                <p className="text-2xl font-bold text-white">
                  {Math.round(weather.temperature?.degrees || 0)}°C
                </p>
                <p className="text-xs text-gray-400">
                  {weather.weatherCondition?.description?.text || 'N/A'}
                </p>
              </div>
            </div>
            <div className="mt-2 space-y-1 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Droplet className="w-4 h-4" />
                <span>Humidity: {weather.relativeHumidity || 'N/A'}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4" />
                <span>Wind: {weather.wind?.speed?.value || 'N/A'} km/h</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
