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
    <div className="card animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {event.title}
        </h3>
        {isPast && (
          <button
            onClick={generateSummary}
            disabled={isGenerating}
            className="btn-secondary text-sm ml-2 flex-shrink-0"
          >
            {isGenerating ? 'Generating...' : 'Generate Summary'}
          </button>
        )}
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="font-medium">📅</span>
          <span>{formatDate(event.start)}</span>
          {event.durationMinutes && (
            <span className="text-gray-500">• {event.durationMinutes} min</span>
          )}
        </div>
        
        {event.attendees.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="font-medium">👥</span>
            <div className="flex gap-1">
              {event.attendees.slice(0, 3).map((attendee, index) => (
                <div
                  key={index}
                  className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-medium"
                  title={attendee.displayName || attendee.email}
                >
                  {getAttendeeInitials(attendee)}
                </div>
              ))}
              {event.attendees.length > 3 && (
                <div className="w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-xs font-medium">
                  +{event.attendees.length - 3}
                </div>
              )}
            </div>
          </div>
        )}
        
        {event.description && (
          <div className="flex items-start gap-2">
            <span className="font-medium mt-0.5">📝</span>
            <p className="text-gray-700 line-clamp-2">
              {event.description.slice(0, 100)}
              {event.description.length > 100 && '...'}
            </p>
          </div>
        )}
        
        {summary && (
          <div className="mt-4 p-3 bg-blue-50 rounded-md">
            <h4 className="font-medium text-blue-900 mb-2">AI Summary</h4>
            <p className="text-blue-800 text-sm">{summary}</p>
          </div>
        )}
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-100">
        <a
          href={event.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          View in Calendar →
        </a>
      </div>
    </div>
  );
}