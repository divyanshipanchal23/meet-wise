import React, { useState } from 'react';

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

interface EventCardProps {
  event: Event;
  isPast?: boolean;
  token?: string;
}

export default function EventCard({ event, isPast = false, token }: EventCardProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const getAttendeeInitials = (attendee: { email: string; displayName?: string }) => {
    if (attendee.displayName) {
      return attendee.displayName
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return attendee.email[0].toUpperCase();
  };

  const generateSummary = async () => {
    if (!token) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ eventData: event }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setSummary(data.summary);
      } else {
        console.error('Failed to generate summary');
      }
    } catch (error) {
      console.error('Error generating summary:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="meeting-card group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-700 transition-colors">
            {event.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <span className="text-blue-600">📅</span>
              <span>{formatDate(event.start)}</span>
            </div>
            {event.durationMinutes && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {event.durationMinutes} min
              </span>
            )}
          </div>
        </div>
        {isPast && (
          <button
            onClick={generateSummary}
            disabled={isGenerating}
            className="btn-secondary text-sm flex items-center gap-2 flex-shrink-0 hover:scale-105 transition-transform"
          >
            <span className={isGenerating ? 'animate-spin' : ''}>
              {isGenerating ? '⏳' : '🤖'}
            </span>
            {isGenerating ? 'Generating...' : 'AI Summary'}
          </button>
        )}
      </div>
      
      <div className="space-y-3">
        {event.attendees.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <span className="text-blue-600">👥</span>
              <span className="font-medium">{event.attendees.length} attendees</span>
            </div>
            <div className="flex -space-x-2">
              {event.attendees.slice(0, 4).map((attendee, index) => (
                <div
                  key={index}
                  className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm"
                  title={attendee.displayName || attendee.email}
                >
                  {getAttendeeInitials(attendee)}
                </div>
              ))}
              {event.attendees.length > 4 && (
                <div className="w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm">
                  +{event.attendees.length - 4}
                </div>
              )}
            </div>
          </div>
        )}
        
        {event.description && (
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">📝</span>
              <p className="text-gray-700 text-sm leading-relaxed">
                {event.description.slice(0, 120)}
                {event.description.length > 120 && '...'}
              </p>
            </div>
          </div>
        )}
        
        {summary && (
          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🤖</span>
              <h4 className="font-bold text-blue-900">AI Summary</h4>
            </div>
            <p className="text-blue-800 text-sm leading-relaxed">{summary}</p>
          </div>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
        <a
          href={event.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 group/link"
        >
          View in Calendar
          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
        </a>
        {isPast && !summary && (
          <div className="text-xs text-gray-400">
            Click "AI Summary" to generate insights
          </div>
        )}
      </div>
    </div>
  );
}