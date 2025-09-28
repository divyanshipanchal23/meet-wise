# Calendar AI - Next.js Google Calendar Integration

## Overview
A Next.js web application that integrates with Google Calendar API and provides AI-powered meeting summaries using Gemini AI. The app displays upcoming and past meetings in a clean, modern interface with the ability to generate intelligent summaries for completed meetings.

## Project Status
**Current State**: Core application complete and running successfully
**Last Updated**: September 28, 2025

## Recent Changes
- Set up Next.js with TypeScript and Tailwind CSS
- Integrated Google Calendar API with OAuth2 authentication
- Added Gemini AI integration for meeting summaries
- Created responsive UI with loading states and error handling
- Configured project for Replit environment with proper domain handling

## Architecture
```
├── pages/
│   ├── index.tsx                 # Main dashboard with meeting lists
│   ├── _app.tsx                  # App wrapper with global styles
│   └── api/
│       ├── auth/
│       │   ├── login.ts          # OAuth login endpoint
│       │   └── callback.ts       # OAuth callback handler
│       ├── calendar/
│       │   ├── upcoming.ts       # Fetch upcoming meetings
│       │   └── past.ts           # Fetch past meetings
│       └── ai/
│           └── summarize.ts      # AI meeting summarization
├── components/
│   └── EventCard.tsx            # Reusable meeting card component
├── lib/
│   ├── auth.ts                  # Google OAuth configuration
│   └── gemini.ts                # Gemini AI integration
└── styles/
    └── globals.css              # Global Tailwind styles
```

## Technology Stack
- **Frontend**: Next.js 15.5.4 with TypeScript
- **Styling**: Tailwind CSS v4
- **Authentication**: Google OAuth2 with googleapis package
- **AI**: Google Gemini API for meeting summaries
- **Hosting**: Replit with custom domain support

## Features Implemented
✅ Google OAuth authentication flow
✅ Calendar integration (upcoming & past meetings)
✅ AI-powered meeting summaries with Gemini
✅ Responsive UI with Tailwind CSS
✅ Loading states and error handling
✅ Empty states for no meetings
✅ Real-time data fetching
✅ Modern, intuitive design

## Environment Variables
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret
- `GEMINI_API_KEY` - Gemini AI API key
- `REPLIT_DOMAINS` - Auto-configured Replit domain

## Development Workflow
The application runs on port 5000 and is configured for the Replit environment with proper host binding and domain handling.

## User Instructions
1. Click "Connect Google Calendar" to authenticate
2. Grant calendar permissions 
3. View upcoming meetings in the left panel
4. Browse past meetings in the right panel
5. Click "Generate Summary" on past meetings for AI insights

## Next Steps (Future Enhancements)
- Add meeting creation and editing
- Implement calendar sync and notifications  
- Add bulk operations for meetings
- Create analytics dashboard
- Add meeting conflict detection