import type { NextApiRequest, NextApiResponse } from 'next';
import { getCalendarClient } from '../../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { token } = req.query;

  if (!token || typeof token !== 'string') {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const tokenData = JSON.parse(decodeURIComponent(token));
    const calendar = getCalendarClient(tokenData.access_token);

    const now = new Date();
    const response = await calendar.events.list({
      calendarId: 'primary',
      timeMax: now.toISOString(),
      maxResults: 5,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = (response.data.items || []).map(event => ({
      id: event.id,
      title: event.summary || 'No title',
      start: event.start?.dateTime || event.start?.date,
      end: event.end?.dateTime || event.end?.date,
      durationMinutes: event.start?.dateTime && event.end?.dateTime 
        ? Math.round((new Date(event.end.dateTime).getTime() - new Date(event.start.dateTime).getTime()) / (1000 * 60))
        : null,
      attendees: event.attendees || [],
      description: event.description || '',
      link: event.htmlLink,
    })).reverse(); // Most recent first

    res.status(200).json({ events });
  } catch (error) {
    console.error('Calendar API error:', error);
    res.status(500).json({ message: 'Failed to fetch calendar events' });
  }
}