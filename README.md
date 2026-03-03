# AI Movie Insight Builder

A production-ready full-stack application that provides AI-powered sentiment analysis for movies using IMDb data.

![Tech Stack](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

## 📋 Overview

Enter an IMDb movie ID and get comprehensive movie insights including:
- Movie title, poster, cast, year, and rating
- Plot summary
- **AI-generated audience sentiment analysis**
- **Sentiment classification** (positive/mixed/negative)

## ✨ Features

- 🎬 **Movie Data Fetching** - Retrieves complete movie information from OMDb API
- 🤖 **AI Sentiment Analysis** - OpenAI-powered sentiment analysis of audience reception
- 🎨 **Premium UI** - Modern, responsive design with Framer Motion animations
- 🔒 **Input Validation** - Robust IMDb ID format validation
- ⚡ **Fast & Reliable** - Built with TypeScript for type safety
- 🧪 **Well Tested** - Comprehensive unit tests with Jest and React Testing Library
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## 🛠 Tech Stack

### Frontend
- **React 18** with **Vite** - Fast, modern build tool
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **TypeScript** - End-to-end type safety
- **OpenAI API** - GPT-3.5 for sentiment analysis
- **OMDb API** - Movie database integration
- **CORS** - Cross-origin resource sharing

### Testing
- **Jest** + **Supertest** - Backend testing
- **Vitest** + **React Testing Library** - Frontend testing

## 📁 Project Structure

```
AI Movie Insight Builder/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration and env validation
│   │   ├── middleware/      # Error handling, validation
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic (movie, AI)
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Helper functions
│   │   └── server.ts        # Express app entry point
│   ├── tests/               # Jest tests
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API calls
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Helper functions
│   │   ├── tests/           # Vitest tests
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **OMDb API Key** - [Get free key](http://www.omdbapi.com/apikey.aspx)
- **OpenAI API Key** - [Get key](https://platform.openai.com/api-keys)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
PORT=5000
NODE_ENV=development

OMDB_API_KEY=your_omdb_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

FRONTEND_URL=http://localhost:5173
```

5. Start development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

5. Start development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test                  # Run tests once
npm run test:watch        # Run tests in watch mode
```

### Frontend Tests

```bash
cd frontend
npm test                  # Run tests once
npm run test:watch        # Run tests in watch mode
```

## 🌐 API Documentation

### Endpoints

#### Get Movie Insights

```http
GET /api/movie/:imdbId
```

**Parameters:**
- `imdbId` (string, required) - IMDb movie ID (format: tt#######)

**Example Request:**
```bash
curl http://localhost:5000/api/movie/tt0133093
```

**Success Response (200):**
```json
{
  "title": "The Matrix",
  "poster": "https://...",
  "cast": ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
  "year": "1999",
  "rating": "8.7",
  "plot": "A computer hacker learns from mysterious rebels...",
  "aiSummary": "Audiences generally love this groundbreaking sci-fi film...",
  "sentimentClassification": "positive"
}
```

**Error Responses:**

- **400 Bad Request** - Invalid IMDb ID format
- **404 Not Found** - Movie not found
- **503 Service Unavailable** - Network error
- **504 Gateway Timeout** - Request timeout

#### Health Check

```http
GET /health
```

**Success Response (200):**
```json
{
  "status": "ok",
  "timestamp": "2024-03-15T10:30:00.000Z",
  "environment": "development"
}
```

## 🎨 UI Components

### SearchInput
- Input field with IMDb ID validation
- Real-time format checking
- Loading state handling
- Example IMDb IDs for quick testing

### MovieCard
- Movie poster with fallback
- Title, year, and rating display
- Cast member badges
- Plot summary
- AI sentiment section with badge

### SentimentBadge
- Color-coded sentiment indicators:
  - 🟢 **Green** - Positive sentiment
  - 🟡 **Yellow** - Mixed sentiment
  - 🔴 **Red** - Negative sentiment

### LoadingSpinner
- Animated loading indicator
- Status messages

### ErrorMessage
- User-friendly error display
- Retry functionality

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port | No (default: 5000) |
| NODE_ENV | Environment | No (default: development) |
| OMDB_API_KEY | OMDb API key | **Yes** |
| OPENAI_API_KEY | OpenAI API key | **Yes** |
| FRONTEND_URL | Frontend URL for CORS | No (default: localhost:5173) |

#### Frontend (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| VITE_API_URL | Backend API URL | No (default: localhost:5000) |

## 🚢 Deployment

### Backend Deployment (Render/Railway)

#### Render

1. Create new Web Service
2. Connect your repository
3. Configure:
   - **Build Command:** `cd backend && npm install && npm run build`
   - **Start Command:** `cd backend && npm start`
   - **Environment:** Node
4. Add environment variables in Render dashboard
5. Deploy

#### Railway

1. Create new project
2. Add service from GitHub repo
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Add environment variables
5. Deploy

### Frontend Deployment (Vercel)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Navigate to frontend directory:
```bash
cd frontend
```

3. Deploy:
```bash
vercel
```

4. Follow prompts and configure:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

5. Add environment variables in Vercel dashboard:
   - `VITE_API_URL` - Your backend URL

### Post-Deployment

1. Update backend `FRONTEND_URL` environment variable with your Vercel URL
2. Update frontend `VITE_API_URL` environment variable with your backend URL
3. Redeploy both services

## 🐛 Common Issues & Solutions

### Backend Won't Start

**Issue:** Missing environment variables
```
Error: Missing required environment variables: OMDB_API_KEY, OPENAI_API_KEY
```

**Solution:** Copy `.env.example` to `.env` and fill in your API keys

---

**Issue:** Port already in use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:** Change `PORT` in `.env` or kill the process using port 5000

### Frontend Can't Connect to Backend

**Issue:** CORS error in browser console

**Solution:** 
1. Ensure backend is running
2. Check `FRONTEND_URL` in backend `.env` matches your frontend URL
3. Verify `VITE_API_URL` in frontend `.env` points to backend

### Movie Not Found

**Issue:** Valid IMDb ID but movie not found

**Solution:** 
- Verify the IMDb ID exists on [IMDb.com](https://www.imdb.com)
- Check your OMDb API key is valid
- Ensure you haven't exceeded OMDb API limits (1,000 requests/day on free tier)

### AI Analysis Fails

**Issue:** OpenAI API error

**Solution:**
- Check OpenAI API key is valid
- Verify you have sufficient credits
- The app will use fallback sentiment based on IMDb rating

## 📊 Tech Stack Rationale

### Why React + Vite?
- **Fast HMR** - Instant updates during development
- **Modern Build Tool** - Optimized for speed
- **Better DX** - Superior developer experience vs CRA

### Why TypeScript?
- **Type Safety** - Catch errors at compile time
- **Better IDE Support** - Autocomplete, refactoring
- **Self-Documenting** - Types serve as documentation
- **Scalability** - Easier to maintain as project grows

### Why Tailwind CSS?
- **Rapid Development** - No context switching
- **Consistency** - Design system built-in
- **Small Bundle** - Purges unused styles
- **Responsive** - Mobile-first utilities

### Why Express.js?
- **Minimal & Flexible** - No bloat
- **Mature Ecosystem** - Extensive middleware
- **Well Documented** - Large community
- **Production Ready** - Used by major companies

### Why OpenAI GPT-3.5?
- **Cost Effective** - Cheaper than GPT-4
- **Fast Response** - Low latency
- **Reliable** - Consistent output quality
- **JSON Mode** - Structured responses

## 🔐 Security Considerations

- ✅ Input validation on both frontend and backend
- ✅ Environment variables for sensitive data
- ✅ CORS properly configured
- ✅ Request timeouts to prevent hanging
- ✅ Sanitization of user inputs
- ✅ No API keys in frontend code
- ✅ Error messages don't leak sensitive info

## 🎯 Assumptions

1. **OMDb API** is sufficient for movie data (cast, plot, ratings)
2. **OpenAI GPT-3.5-turbo** provides adequate sentiment analysis quality
3. Users primarily access via **modern browsers** (last 2 versions)
4. **English language** movies are the primary use case
5. **Free tier API limits** are acceptable for demo purposes
6. Sentiment is based on **IMDb rating + AI analysis** of movie metadata
7. No user authentication required (public tool)

## 📝 Future Enhancements

- [ ] User authentication and saved searches
- [ ] Movie recommendations based on sentiment
- [ ] Batch analysis of multiple movies
- [ ] Detailed sentiment breakdown (plot, acting, direction)
- [ ] Integration with other movie databases (TMDb, etc.)
- [ ] Social sharing features
- [ ] Rate limiting and caching for API calls
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 🤝 Contributing

This is a demonstration project. Feel free to fork and adapt for your needs.

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- [OMDb API](http://www.omdbapi.com/) - Movie data provider
- [OpenAI](https://openai.com/) - AI sentiment analysis
- [IMDb](https://www.imdb.com/) - Movie database reference
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library

## 📞 Support

For issues or questions:
1. Check this README thoroughly
2. Review the code comments
3. Test with example IMDb IDs: `tt0133093`, `tt0111161`, `tt0468569`

---

**Built with ❤️ using React, TypeScript, and OpenAI**
