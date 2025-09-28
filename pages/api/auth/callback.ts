import type { NextApiRequest, NextApiResponse } from 'next';
import { getAccessToken } from '../../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { code } = req.query;

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ message: 'Authorization code required' });
  }

  try {
    const tokens = await getAccessToken(code);
    
    // In a real app, you'd save tokens to session/database
    // For now, we'll redirect with token as query param (not secure for production)
    const redirectUrl = `/?token=${encodeURIComponent(JSON.stringify(tokens))}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('Token exchange error:', error);
    res.status(500).json({ message: 'Token exchange failed' });
  }
}