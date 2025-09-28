# MeetWise - Smart Meeting Assistant

A Next.js web application that integrates with Google Calendar API and provides AI-powered meeting summaries using Gemini AI. The app displays upcoming and past meetings in a clean, modern interface with the ability to generate intelligent summaries for completed meetings.

## Features

✅ **Google OAuth Authentication** - Secure login with Google Calendar access  
✅ **Calendar Integration** - Fetch upcoming and past meetings from Google Calendar  
✅ **AI-Powered Summaries** - Generate intelligent summaries using Gemini AI  
✅ **Responsive Design** - Modern UI with Tailwind CSS  
✅ **Loading States** - Proper UX with loading indicators and error handling  
✅ **Real-time Data** - Live calendar data with refresh functionality  

## Technology Stack

- **Frontend**: Next.js 15.5.4 with TypeScript
- **Styling**: Tailwind CSS v4
- **Authentication**: Google OAuth2 with googleapis package
- **AI**: Google Gemini API for meeting summaries
- **Deployment**: Vercel-ready

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd MeetWise
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure your API keys:

```bash
cp env.example .env.local
```

Edit `.env.local` with your actual API keys:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Next.js Configuration (for production)
NEXTAUTH_URL=http://localhost:3000
```

### 3. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Calendar API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback` (for development)
   - `https://yourdomain.com/api/auth/callback` (for production)

### 4. Gemini AI Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add the key to your `.env.local` file

### 5. Run the Application

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

The app will be available at `http://localhost:3000`

## Usage

1. **Connect Calendar**: Click "Connect Google Calendar" to authenticate
2. **View Meetings**: See upcoming meetings in the left panel, past meetings in the right
3. **Generate Summaries**: Click "Generate Summary" on past meetings for AI insights
4. **Refresh Data**: Use the refresh button to get latest calendar data

## Project Structure

```
├── pages/
│   ├── index.tsx                 # Main dashboard
│   ├── _app.tsx                  # App wrapper
│   └── api/
│       ├── auth/                 # OAuth endpoints
│       ├── calendar/             # Calendar API endpoints
│       └── ai/                   # AI summarization
├── components/
│   └── EventCard.tsx            # Meeting card component
├── lib/
│   ├── auth.ts                  # Google OAuth configuration
│   └── gemini.ts                # Gemini AI integration
└── styles/
    └── globals.css              # Global styles
```

## Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET` 
- `GEMINI_API_KEY`
- `NEXTAUTH_URL` (set to your production domain)

## Requirements Fulfilled

### Core Requirements ✅
- **Auth**: Google OAuth implementation
- **Calendar Integration**: Fetches 5 upcoming and 5 past meetings
- **Display**: Shows title, time, duration, attendees, description
- **Frontend**: React + Tailwind CSS + TypeScript
- **AI Summary**: Gemini AI integration for meeting summaries
- **Error & Loading Handling**: Comprehensive UX state management

### Bonus Features ✅
- **AI Integration**: Realistic meeting summaries with Gemini
- **Clean Architecture**: Well-organized code structure
- **Modern UI**: Responsive design with animations
- **Production Ready**: Vercel deployment configuration

## Future Enhancements

- Meeting creation and editing
- Calendar sync and notifications
- Bulk operations for meetings
- Analytics dashboard
- Meeting conflict detection
- Export functionality
- Team collaboration features

## License

MIT License - feel free to use this project for learning and development.
