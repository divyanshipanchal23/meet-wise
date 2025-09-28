import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import EventCard from '../components/EventCard';

interface Event {
  id: string;
  title: string;
  start: string;
  end: string;
  durationMinutes: number | null;
  attendees: Array<{ email: string; displayName?: string }>;
  description: string;
  link: string;
}

export default function Home() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<Event[]>([]);
  const [isLoadingUpcoming, setIsLoadingUpcoming] = useState(false);
  const [isLoadingPast, setIsLoadingPast] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const { token: tokenFromUrl } = router.query;
    if (tokenFromUrl && typeof tokenFromUrl === 'string') {
      setToken(tokenFromUrl);
      // Remove token from URL for security
      router.replace('/', undefined, { shallow: true });
    }
  }, [router]);

  useEffect(() => {
    if (token) {
      fetchEvents();
    }
  }, [token]);

  const fetchEvents = async () => {
    if (!token) return;

    setError(null);
    setIsLoadingUpcoming(true);
    setIsLoadingPast(true);

    try {
      const [upcomingResponse, pastResponse] = await Promise.all([
        fetch(`/api/calendar/upcoming?token=${encodeURIComponent(token)}`),
        fetch(`/api/calendar/past?token=${encodeURIComponent(token)}`),
      ]);

      if (upcomingResponse.ok) {
        const upcomingData = await upcomingResponse.json();
        setUpcomingEvents(upcomingData.events || []);
      } else {
        throw new Error('Failed to fetch upcoming events');
      }

      if (pastResponse.ok) {
        const pastData = await pastResponse.json();
        setPastEvents(pastData.events || []);
      } else {
        throw new Error('Failed to fetch past events');
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Failed to fetch calendar events. Please try again.');
    } finally {
      setIsLoadingUpcoming(false);
      setIsLoadingPast(false);
    }
  };

  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Head>
          <title>Calendar AI - Smart Meeting Assistant</title>
          <meta name="description" content="AI-powered calendar app with meeting summaries" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                📅 Calendar <span className="text-primary-600">AI</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Transform your calendar experience with AI-powered meeting summaries.
                Connect your Google Calendar and get intelligent insights about your meetings.
              </p>
              <button
                onClick={handleLogin}
                className="btn-primary text-lg px-8 py-3 animate-fade-in"
              >
                🚀 Connect Google Calendar
              </button>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold mb-2">Smart Scheduling</h3>
              <p className="text-gray-600">View your upcoming and past meetings in a clean, intuitive interface.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI Summaries</h3>
              <p className="text-gray-600">Generate intelligent summaries of your past meetings with one click.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Calendar AI - Dashboard</title>
        <meta name="description" content="Your AI-powered calendar dashboard" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              📅 Calendar <span className="text-primary-600">AI</span>
            </h1>
            <button
              onClick={fetchEvents}
              className="btn-secondary"
              disabled={isLoadingUpcoming || isLoadingPast}
            >
              {(isLoadingUpcoming || isLoadingPast) ? '🔄 Refreshing...' : '🔄 Refresh'}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Meetings */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">⏭️ Upcoming Meetings</h2>
              {isLoadingUpcoming && (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
              )}
            </div>
            
            <div className="space-y-4">
              {isLoadingUpcoming ? (
                // Loading skeletons
                [...Array(3)].map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))
              ) : upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} token={token} />
                ))
              ) : (
                <div className="card text-center py-8">
                  <div className="text-4xl mb-2">🎉</div>
                  <p className="text-gray-600">No upcoming meetings found.</p>
                  <p className="text-sm text-gray-500 mt-1">Enjoy your free time!</p>
                </div>
              )}
            </div>
          </section>

          {/* Past Meetings */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">📚 Past Meetings</h2>
              {isLoadingPast && (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
              )}
            </div>
            
            <div className="space-y-4">
              {isLoadingPast ? (
                // Loading skeletons
                [...Array(3)].map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))
              ) : pastEvents.length > 0 ? (
                pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} isPast token={token} />
                ))
              ) : (
                <div className="card text-center py-8">
                  <div className="text-4xl mb-2">📝</div>
                  <p className="text-gray-600">No past meetings found.</p>
                  <p className="text-sm text-gray-500 mt-1">Your meeting history will appear here.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}