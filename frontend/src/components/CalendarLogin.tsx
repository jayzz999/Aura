import { useState, useEffect } from 'react';
import { useGoogleLogin, googleLogout } from '@react-oauth/google';
import { Button } from '@/components/ui/button';
import axios from 'axios';

type CalendarEvent = {
  id: string;
  summary: string;
  start: string;
  end: string;
  location?: string;
};

type CalendarLoginProps = {
  onEventsChange: (events: CalendarEvent[]) => void;
};

export function CalendarLogin({ onEventsChange }: CalendarLoginProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setAccessToken(tokenResponse.access_token);
        const response = await axios.get(
          'https://www.googleapis.com/calendar/v3/calendars/primary/events',
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
            params: {
              timeMin: new Date().toISOString(),
              maxResults: 10,
              singleEvents: true,
              orderBy: 'startTime',
            },
          }
        );

        const events: CalendarEvent[] = response.data.items.map((item: any) => ({
          id: item.id,
          summary: item.summary || 'Untitled Event',
          start: item.start.dateTime || item.start.date,
          end: item.end.dateTime || item.end.date,
          location: item.location,
        }));

        setCalendarEvents(events);
        setIsLoggedIn(true);
        onEventsChange(events);
      } catch (error) {
        console.error('Error fetching calendar events:', error);
        alert('Failed to fetch calendar events. Please try again.');
      }
    },
    onError: () => {
      console.error('Login Failed');
      alert('Google login failed. Please try again.');
    },
    scope: 'https://www.googleapis.com/auth/calendar.readonly',
  });

  const handleLogout = () => {
    googleLogout();
    setIsLoggedIn(false);
    setCalendarEvents([]);
    setAccessToken(null);
    onEventsChange([]);
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">My Schedule</h3>
        <p className="text-sm text-gray-400">
          {isLoggedIn ? 'Your upcoming events from Google Calendar' : 'Connect to view your calendar'}
        </p>
      </div>
      <div className="space-y-4">
        {!isLoggedIn ? (
          <Button
            type="button"
            onClick={() => login()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 cursor-pointer relative z-20"
          >
            Sign in with Google
          </Button>
        ) : (
          <>
            <div className="space-y-3">
              {calendarEvents.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">
                  No upcoming events found
                </p>
              ) : (
                calendarEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-white/10 rounded-lg border border-white/10">
                    <p className="font-medium text-white">{event.summary}</p>
                    <p className="text-sm text-gray-400">
                      {formatDateTime(event.start)}
                    </p>
                    {event.location && (
                      <p className="text-sm text-gray-400">
                        {event.location}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
            <Button type="button" variant="outline" onClick={handleLogout} className="w-full">
              Logout
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
