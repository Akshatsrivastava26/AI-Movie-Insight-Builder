# Architecture Diagram - AI Movie Insight Builder

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                           USER                                  │
│                     (Web Browser)                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (Vercel)                          │
│                   React + TypeScript + Vite                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ SearchInput  │  │  MovieCard   │  │SentimentBadge│        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Loading    │  │    Error     │  │   App.tsx    │        │
│  │   Spinner    │  │   Message    │  │ (State Mgmt) │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐          │
│  │         API Service (services/api.ts)           │          │
│  │         - Axios HTTP Client                     │          │
│  │         - Error Handling                        │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ REST API
                             │ GET /api/movie/:imdbId
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Render/Railway)                     │
│                  Express.js + TypeScript                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────┐        │
│  │            server.ts (Express App)                │        │
│  └───────────────────────────────────────────────────┘        │
│                           ▼                                     │
│  ┌───────────────────────────────────────────────────┐        │
│  │        Middleware (CORS, Validation, Error)       │        │
│  └───────────────────────────────────────────────────┘        │
│                           ▼                                     │
│  ┌───────────────────────────────────────────────────┐        │
│  │              movieRoutes.ts                       │        │
│  │         - GET /api/movie/:imdbId                  │        │
│  │         - GET /health                             │        │
│  └───────────────────────────────────────────────────┘        │
│                           ▼                                     │
│  ┌──────────────────────┐  ┌──────────────────────┐          │
│  │   movieService.ts    │  │    aiService.ts      │          │
│  │  - Fetch movie data  │  │ - AI sentiment       │          │
│  │  - Parse response    │  │ - Generate summary   │          │
│  │  - Sanitize data     │  │ - Classify sentiment │          │
│  └──────────────────────┘  └──────────────────────┘          │
│             │                          │                        │
└─────────────┼──────────────────────────┼────────────────────────┘
              │                          │
              ▼                          ▼
    ┌─────────────────┐        ┌─────────────────┐
    │   OMDb API      │        │   OpenAI API    │
    │  (Movie Data)   │        │  (GPT-3.5)      │
    └─────────────────┘        └─────────────────┘
```

---

## Request Flow Diagram

```
USER ENTERS IMDB ID (tt0133093)
         │
         ▼
┌────────────────────┐
│  SearchInput.tsx   │ ← Validates format (tt + digits)
│  - Input field     │
│  - Validation      │
└────────────────────┘
         │
         ▼ (if valid)
┌────────────────────┐
│     App.tsx        │ ← State management
│  - loadingState    │   Sets loading = true
│  - movie data      │
│  - error state     │
└────────────────────┘
         │
         ▼
┌────────────────────┐
│ LoadingSpinner.tsx │ ← Shows loading animation
└────────────────────┘
         │
         ▼
┌────────────────────┐
│  services/api.ts   │ ← Makes HTTP request
│  axios.get(...)    │   GET /api/movie/tt0133093
└────────────────────┘
         │
         ▼ (crosses network)
┌────────────────────┐
│  Backend Server    │
│  localhost:5000    │
└────────────────────┘
         │
         ▼
┌────────────────────┐
│ Validation         │ ← Validates IMDb ID format
│ Middleware         │   (tt + 7-10 digits)
└────────────────────┘
         │
         ▼
┌────────────────────┐
│  movieRoutes.ts    │ ← Route handler
│  GET /:imdbId      │
└────────────────────┘
         │
         ▼
┌────────────────────┐
│ movieService.ts    │ ← Fetches from OMDb API
│ getMovieData()     │   axios.get(omdbapi.com)
└────────────────────┘
         │
         ▼
┌────────────────────┐
│   OMDb API         │ ← Returns movie data
│  (External API)    │   Title, cast, year, rating, plot
└────────────────────┘
         │
         ▼ (movie data returned)
┌────────────────────┐
│  aiService.ts      │ ← Generates AI sentiment
│ analyzeSentiment() │   Calls OpenAI API
└────────────────────┘
         │
         ▼
┌────────────────────┐
│   OpenAI API       │ ← GPT-3.5 analyzes movie
│  (External API)    │   Returns sentiment summary
└────────────────────┘
         │
         ▼ (combined data)
┌────────────────────┐
│   Response JSON    │ ← Backend sends combined data
│  {                 │   Movie data + AI sentiment
│    title,          │
│    cast,           │
│    aiSummary,      │
│    classification  │
│  }                 │
└────────────────────┘
         │
         ▼ (data received)
┌────────────────────┐
│     App.tsx        │ ← Updates state
│  setMovie(data)    │   loadingState = 'success'
└────────────────────┘
         │
         ▼
┌────────────────────┐
│   MovieCard.tsx    │ ← Renders movie data
│  - Poster          │   with animations
│  - Details         │
│  - AI Summary      │
│  - SentimentBadge  │
└────────────────────┘
         │
         ▼
     USER SEES RESULT
```

---

## Component Hierarchy

```
App.tsx (Root Component)
│
├── Header
│   ├── Title: "AI Movie Insight Builder"
│   └── Subtitle
│
├── SearchInput
│   ├── Input Field
│   │   ├── Placeholder
│   │   ├── Validation
│   │   └── Format hint
│   ├── Submit Button
│   │   ├── Normal state
│   │   └── Loading state
│   ├── Error Message
│   └── Example IMDb IDs
│
├── Conditional Rendering (based on loadingState)
│   │
│   ├── IF loadingState === 'loading'
│   │   └── LoadingSpinner
│   │       ├── Animated spinner
│   │       └── Status text
│   │
│   ├── IF loadingState === 'error'
│   │   └── ErrorMessage
│   │       ├── Error icon
│   │       ├── Error text
│   │       └── Retry button
│   │
│   └── IF loadingState === 'success'
│       └── MovieCard
│           ├── Poster Image
│           │   └── Fallback image
│           ├── Movie Details
│           │   ├── Title
│           │   ├── Year
│           │   └── Rating (with star icon)
│           ├── Plot Summary
│           ├── Cast List
│           │   └── Actor badges (array)
│           └── AI Sentiment Section
│               ├── Section header
│               ├── SentimentBadge
│               │   ├── Icon (smile/neutral/frown)
│               │   └── Label (positive/mixed/negative)
│               └── AI Summary text
│
└── Footer
    ├── Tech stack info
    └── Credits
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────┐
│                  USER ACTION                        │
│              (Enters IMDb ID)                       │
└───────────────────┬─────────────────────────────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │   Input Validation   │
         │   (Frontend)         │
         │  - Format check      │
         │  - Required check    │
         └──────────┬───────────┘
                    │
         ┌──────────┴───────────┐
         │ Valid?               │
         └──────────┬───────────┘
         No ◄───────┤
         │          │
         │          Yes
         ▼          │
    Show Error      ▼
         ┌──────────────────────┐
         │   API Request        │
         │   (Frontend → Backend)│
         │   axios.get(...)     │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │  Backend Validation  │
         │  (Middleware)        │
         └──────────┬───────────┘
                    │
         ┌──────────┴───────────┐
         │ Valid?               │
         └──────────┬───────────┘
         No ◄───────┤
         │          │
         │          Yes
         ▼          │
    Return 400      ▼
         ┌──────────────────────┐
         │  Fetch Movie Data    │
         │  (OMDb API)          │
         └──────────┬───────────┘
                    │
         ┌──────────┴───────────┐
         │ Found?               │
         └──────────┬───────────┘
         No ◄───────┤
         │          │
         │          Yes
         ▼          │
    Return 404      ▼
         ┌──────────────────────┐
         │   Movie Data         │
         │   {                  │
         │     title,           │
         │     cast,            │
         │     year,            │
         │     rating,          │
         │     plot             │
         │   }                  │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │  AI Analysis         │
         │  (OpenAI API)        │
         │  - Generate prompt   │
         │  - Call GPT-3.5      │
         │  - Parse response    │
         └──────────┬───────────┘
                    │
         ┌──────────┴───────────┐
         │ AI Success?          │
         └──────────┬───────────┘
         No ◄───────┤
         │          │
         │          Yes
         ▼          │
    Use Fallback    │
         │          │
         └──────────┴───────────┐
                    │
                    ▼
         ┌──────────────────────┐
         │  Combined Response   │
         │  {                   │
         │    ...movieData,     │
         │    aiSummary,        │
         │    classification    │
         │  }                   │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │   Frontend Receives  │
         │   - Update state     │
         │   - Trigger render   │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │   Display Results    │
         │   (MovieCard)        │
         │   - Show poster      │
         │   - Show details     │
         │   - Show AI summary  │
         │   - Show sentiment   │
         └──────────────────────┘
```

---

## Error Handling Flow

```
┌─────────────────────────────────────────────────────┐
│                 ERROR SCENARIOS                     │
└─────────────────────────────────────────────────────┘

1. INVALID FORMAT
   User enters "invalid123"
   ↓
   Frontend validation fails
   ↓
   Show error: "Invalid IMDb ID format..."
   ↓
   User corrects input

2. MOVIE NOT FOUND
   User enters "tt9999999"
   ↓
   Backend calls OMDb API
   ↓
   OMDb returns: Response: "False", Error: "Movie not found"
   ↓
   Backend throws Error("Movie not found")
   ↓
   Error middleware catches (404)
   ↓
   Frontend receives error
   ↓
   Display ErrorMessage component
   ↓
   User can retry

3. NETWORK ERROR
   User has no internet
   ↓
   Frontend axios call fails
   ↓
   Catches: AxiosError (ECONNREFUSED)
   ↓
   Show error: "Cannot connect to server..."
   ↓
   User checks connection

4. API KEY ERROR
   Invalid OMDb API key
   ↓
   OMDb returns 401 Unauthorized
   ↓
   Backend catches: status 401
   ↓
   Throws: "Invalid OMDb API key..."
   ↓
   Frontend shows error
   ↓
   Developer checks .env file

5. TIMEOUT ERROR
   API takes too long
   ↓
   Axios timeout (30 seconds)
   ↓
   Throws: "Request timeout"
   ↓
   Backend returns 504
   ↓
   Frontend shows retry option

6. AI FAILURE
   OpenAI API fails
   ↓
   aiService.analyzeSentiment() catches error
   ↓
   Returns fallback sentiment based on rating
   ↓
   User still gets movie data with basic sentiment
   ↓
   App continues to work (graceful degradation)
```

---

## State Management Flow

```
┌─────────────────────────────────────────────────────┐
│              App.tsx STATE                          │
└─────────────────────────────────────────────────────┘

Initial State:
├── movie: null
├── loadingState: 'idle'
└── error: ''

User enters IMDb ID and clicks Search:
├── movie: null
├── loadingState: 'loading' ← Changed
└── error: ''
         │
         ↓ UI renders LoadingSpinner
         │
API call in progress...
         │
         ↓ Success scenario
├── movie: { ...movieData } ← Changed
├── loadingState: 'success' ← Changed
└── error: ''
         │
         ↓ UI renders MovieCard
         │
         ↓ Error scenario
├── movie: null
├── loadingState: 'error' ← Changed
└── error: 'Movie not found' ← Changed
         │
         ↓ UI renders ErrorMessage
         │
User clicks retry:
├── movie: null ← Reset
├── loadingState: 'idle' ← Reset
└── error: '' ← Reset
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                  PRODUCTION                         │
└─────────────────────────────────────────────────────┘

              INTERNET
                 │
     ┌───────────┴───────────┐
     │                       │
     ▼                       ▼
┌─────────┐            ┌─────────┐
│ VERCEL  │            │ RENDER  │
│Frontend │            │Backend  │
└─────────┘            └─────────┘
     │                       │
     │                       ├─→ OMDb API
     │                       │
     │                       └─→ OpenAI API
     │                       
     └─→ API Calls ──────────┘

Environment Variables:
Frontend (Vercel):
- VITE_API_URL → Points to Render backend

Backend (Render):
- OMDB_API_KEY → OMDb API key
- OPENAI_API_KEY → OpenAI API key
- FRONTEND_URL → Vercel frontend (for CORS)
```

---

This architecture ensures:
✅ Clean separation of concerns
✅ Scalable design
✅ Error resilience
✅ Type safety
✅ Production readiness
