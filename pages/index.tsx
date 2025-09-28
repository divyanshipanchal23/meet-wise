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
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <Head>
          <title>MeetWise - Smart Meeting Assistant</title>
          <meta name="description" content="AI-powered calendar app with meeting summaries" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="animate-fadeInUp">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl mb-8 animate-float">
                <span className="text-4xl">📅</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="text-blue-600">Meet</span>Wise
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Transform your meeting experience with AI-powered insights.
                Connect your Google Calendar and get intelligent summaries of your meetings.
              </p>
              <button
                onClick={handleLogin}
                className="btn-primary text-lg px-10 py-4 text-lg font-semibold shadow-2xl hover:shadow-3xl"
              >
                <span className="flex items-center gap-3">
                  <span className="text-2xl">🚀</span>
                  Connect Google Calendar
                </span>
              </button>
            </div>
          </div>

          <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="feature-card animate-slideInLeft">
              <div className="text-5xl mb-6 animate-float">⏰</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Smart Scheduling</h3>
              <p className="text-gray-600 leading-relaxed">View your upcoming and past meetings in a clean, intuitive interface with real-time updates.</p>
            </div>
            <div className="feature-card animate-fadeInUp" style={{animationDelay: '0.2s'}}>
              <div className="text-5xl mb-6 animate-float" style={{animationDelay: '1s'}}>🤖</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">AI Summaries</h3>
              <p className="text-gray-600 leading-relaxed">Generate intelligent summaries of your past meetings with one click using advanced AI.</p>
            </div>
            <div className="feature-card animate-slideInRight md:col-span-2 lg:col-span-1" style={{animationDelay: '0.4s'}}>
              <div className="text-5xl mb-6 animate-float" style={{animationDelay: '2s'}}>📊</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Analytics</h3>
              <p className="text-gray-600 leading-relaxed">Get insights into your meeting patterns and optimize your schedule for better productivity.</p>
            </div>
          </div>

          {/* Additional Features Section */}
          <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Why Choose MeetWise?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="glass-card animate-fadeInUp" style={{animationDelay: '0.6s'}}>
                <div className="text-3xl mb-3">🔒</div>
                <h4 className="font-semibold text-gray-800 mb-2">Secure</h4>
                <p className="text-sm text-gray-600">Your data stays private and secure</p>
              </div>
              <div className="glass-card animate-fadeInUp" style={{animationDelay: '0.8s'}}>
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="font-semibold text-gray-800 mb-2">Fast</h4>
                <p className="text-sm text-gray-600">Lightning-fast performance</p>
              </div>
              <div className="glass-card animate-fadeInUp" style={{animationDelay: '1s'}}>
                <div className="text-3xl mb-3">🎯</div>
                <h4 className="font-semibold text-gray-800 mb-2">Smart</h4>
                <p className="text-sm text-gray-600">AI-powered insights</p>
              </div>
              <div className="glass-card animate-fadeInUp" style={{animationDelay: '1.2s'}}>
                <div className="text-3xl mb-3">📱</div>
                <h4 className="font-semibold text-gray-800 mb-2">Responsive</h4>
                <p className="text-sm text-gray-600">Works on all devices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <Head>
        <title>MeetWise - Dashboard</title>
        <meta name="description" content="Your AI-powered meeting dashboard" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">📅</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                <span className="text-blue-600">Meet</span>Wise
              </h1>
            </div>
            <button
              onClick={fetchEvents}
              className="btn-secondary flex items-center gap-2"
              disabled={isLoadingUpcoming || isLoadingPast}
            >
              <span className={`text-lg ${(isLoadingUpcoming || isLoadingPast) ? 'animate-spin' : ''}`}>
                {(isLoadingUpcoming || isLoadingPast) ? '⏳' : '🔄'}
              </span>
              {(isLoadingUpcoming || isLoadingPast) ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-red-600 text-xl">⚠️</span>
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Meetings */}
          <section className="animate-slideInLeft">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">⏭️</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Upcoming Meetings</h2>
              {isLoadingUpcoming && (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-600 border-t-transparent"></div>
              )}
            </div>
            
            <div className="space-y-4">
              {isLoadingUpcoming ? (
                // Enhanced loading skeletons
                [...Array(3)].map((_, i) => (
                  <div key={i} className="meeting-card animate-pulse">
                    <div className="loading-shimmer h-4 rounded w-3/4 mb-3"></div>
                    <div className="loading-shimmer h-3 rounded w-1/2 mb-2"></div>
                    <div className="loading-shimmer h-3 rounded w-2/3"></div>
                  </div>
                ))
              ) : upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => (
                  <div key={event.id} className="animate-fadeInUp" style={{animationDelay: `${index * 0.1}s`}}>
                    <EventCard event={event} token={token} />
                  </div>
                ))
              ) : (
                <div className="glass-card text-center py-12 animate-fadeInUp">
                  <div className="text-6xl mb-4 animate-float">🎉</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No upcoming meetings</h3>
                  <p className="text-gray-600">Enjoy your free time! Your schedule is clear.</p>
                </div>
              )}
            </div>
          </section>

          {/* Past Meetings */}
          <section className="animate-slideInRight">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">📚</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Past Meetings</h2>
              {isLoadingPast && (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-600 border-t-transparent"></div>
              )}
            </div>
            
            <div className="space-y-4">
              {isLoadingPast ? (
                // Enhanced loading skeletons
                [...Array(3)].map((_, i) => (
                  <div key={i} className="meeting-card animate-pulse">
                    <div className="loading-shimmer h-4 rounded w-3/4 mb-3"></div>
                    <div className="loading-shimmer h-3 rounded w-1/2 mb-2"></div>
                    <div className="loading-shimmer h-3 rounded w-2/3"></div>
                  </div>
                ))
              ) : pastEvents.length > 0 ? (
                pastEvents.map((event, index) => (
                  <div key={event.id} className="animate-fadeInUp" style={{animationDelay: `${index * 0.1}s`}}>
                    <EventCard event={event} isPast token={token} />
                  </div>
                ))
              ) : (
                <div className="glass-card text-center py-12 animate-fadeInUp">
                  <div className="text-6xl mb-4 animate-float">📝</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No past meetings</h3>
                  <p className="text-gray-600">Your meeting history will appear here.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}