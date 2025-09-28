import type { NextApiRequest, NextApiResponse } from 'next';
import { summarizeMeeting } from '../../../lib/gemini';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { eventData } = req.body;

  if (!eventData) {
    return res.status(400).json({ message: 'Event data required' });
  }

  try {
    const summary = await summarizeMeeting(eventData);
    res.status(200).json({ summary });
  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ message: 'Failed to generate summary' });
  }
}