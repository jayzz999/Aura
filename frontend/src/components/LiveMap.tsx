import { useState, useEffect } from 'react';
import { APIProvider, Map, Marker, useMap } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

type LiveMapProps = {
  isActive: boolean;
  userLocation?: { lat: number; lng: number } | null;
  destination?: string | null;
  origin?: string | null;
};

// Directions sub-component to draw routes
function Directions({ origin, destination, shouldShow }: { origin: string; destination: string; shouldShow: boolean }) {
  const map = useMap();
  const [directionsService, setDirectionsService] = useState<any>(null);
  const [directionsRenderer, setDirectionsRenderer] = useState<any>(null);

  useEffect(() => {
    if (!map) return;

    // @ts-ignore - Google Maps API loaded via script
    const service = new google.maps.DirectionsService();
    // @ts-ignore - Google Maps API loaded via script
    const renderer = new google.maps.DirectionsRenderer({
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: shouldShow ? '#ef4444' : '#3b82f6', // Red when active, blue otherwise
        strokeWeight: 6,
        strokeOpacity: 0.8
      }
    });
    renderer.setMap(map);

    setDirectionsService(service);
    setDirectionsRenderer(renderer);

    return () => {
      renderer.setMap(null);
    };
  }, [map, shouldShow]);

  useEffect(() => {
    if (!directionsService || !directionsRenderer || !origin || !destination) {
      console.log("⏸️ Map components not ready yet...", {
        directionsService: !!directionsService,
        directionsRenderer: !!directionsRenderer,
        origin,
        destination
      });
      return;
    }

    console.log(`🗺️ Directions Service and Renderer are ready. Routing from ${origin} to ${destination}...`);
    console.log(`🎨 Route color: ${shouldShow ? 'RED (ALERT)' : 'BLUE (NORMAL)'}`);

    const request = {
      origin: origin,
      destination: destination,
      // @ts-ignore - Google Maps API loaded via script
      travelMode: google.maps.TravelMode.DRIVING
    };

    directionsService.route(request)
      .then((response: any) => {
        console.log("✅ Google Directions Response (SUCCESS)");
        console.log("📍 Route overview:", response.routes[0]?.summary);
        console.log("⏱️ Duration:", response.routes[0]?.legs[0]?.duration?.text);
        console.log("📏 Distance:", response.routes[0]?.legs[0]?.distance?.text);
        directionsRenderer.setDirections(response);
        console.log("🎨 Route rendered on map!");
      })
      .catch((error: any) => {
        console.error("❌ Google Directions Response (ERROR) ---", error);
      });
  }, [directionsService, directionsRenderer, origin, destination, shouldShow]);

  return null;
}

export function LiveMap({ isActive, userLocation, destination, origin }: LiveMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Default locations
  const defaultOrigin = origin || 'Jumeirah Lake Towers, Dubai';
  const defaultDestination = destination || 'Business Bay, Dubai';

  // Use provided location or fall back to geolocation
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(
    userLocation || null
  );

  useEffect(() => {
    // If userLocation is provided, use it
    if (userLocation) {
      setCurrentLocation(userLocation);
      console.log('LiveMap - Using provided location:', userLocation);
      return;
    }

    // Otherwise, fall back to Dubai coordinates
    console.log('LiveMap - isActive:', isActive);
    console.log('LiveMap - API Key exists:', !!apiKey);
    console.log('LiveMap - Destination:', destination);
    console.log('LiveMap - Origin:', origin);

    // Default to Dubai coordinates
    setCurrentLocation({ lat: 25.0657, lng: 55.1713 });
  }, [isActive, userLocation, apiKey, destination, origin]);

  // Show map always, but change styling based on alert status
  const cardClass = isActive
    ? "border-red-500 border-2 bg-red-50"
    : "border-border bg-white";

  const titleClass = isActive ? "text-red-700" : "text-gray-900";

  return (
    <Card className={cardClass}>
      <CardHeader>
        <div className="flex items-center gap-2">
          {isActive && <AlertTriangle className="h-6 w-6 text-red-600" />}
          <CardTitle className={titleClass}>
            {isActive ? "High Priority: Traffic Alert" : "Route to Office"}
          </CardTitle>
        </div>
        <CardDescription>
          {isActive
            ? "AI suggests an alternate route to your upcoming meeting"
            : "Real-time directions with live traffic data"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[400px] rounded-lg overflow-hidden border border-gray-300">
          {!apiKey ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <p className="text-muted-foreground">Google Maps API key not configured</p>
            </div>
          ) : currentLocation ? (
            <APIProvider apiKey={apiKey}>
              <Map
                defaultCenter={currentLocation}
                defaultZoom={12}
                mapId="aura-traffic-map"
                gestureHandling={'greedy'}
                disableDefaultUI={false}
              >
                <Directions origin={defaultOrigin} destination={defaultDestination} shouldShow={isActive} />
              </Map>
            </APIProvider>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <p className="text-muted-foreground">Loading map...</p>
            </div>
          )}
        </div>
        {isActive ? (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg">
            <p className="text-sm text-red-800 font-bold">
              ⚠️ TRAFFIC ALERT ACTIVE - Route shown with current traffic conditions
            </p>
            <p className="text-xs text-red-600 mt-1">
              Destination: {defaultDestination || 'Not specified'}
            </p>
          </div>
        ) : (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 font-medium">
              📍 Default route displayed • Traffic monitoring active
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
