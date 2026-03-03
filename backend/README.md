# Backend - AI Movie Insight Builder

## Overview

RESTful API built with Express.js and TypeScript that provides movie data enriched with AI-powered sentiment analysis.

## Architecture

### Layers

1. **Routes** (`routes/`) - HTTP endpoints and request handling
2. **Middleware** (`middleware/`) - Validation, error handling
3. **Services** (`services/`) - Business logic
4. **Config** (`config/`) - Environment and configuration
5. **Utils** (`utils/`) - Helper functions
6. **Types** (`types/`) - TypeScript interfaces

### Design Patterns

- **Service Layer Pattern** - Business logic separated from routes
- **Error Handling Middleware** - Centralized error management
- **Dependency Injection** - Services are injected, easy to mock
- **Config Validation** - Fail fast on missing environment variables

## API Endpoints

### Get Movie Insights

```
GET /api/movie/:imdbId
```

**Flow:**
1. Validate IMDb ID format
2. Fetch movie data from OMDb API
3. Generate AI sentiment analysis
4. Combine and return results

### Health Check

```
GET /health
```

Returns server status and environment info.

## Services

### MovieService

Handles OMDb API integration:
- Fetches movie data by IMDb ID
- Parses and sanitizes response
- Handles API errors gracefully

### AIService

Handles OpenAI integration:
- Generates sentiment analysis prompts
- Parses AI responses
- Provides fallback sentiment based on rating

## Error Handling

Centralized error handling with custom `AppError` class:
- 400 - Bad Request (validation errors)
- 404 - Not Found (movie not found)
- 503 - Service Unavailable (network issues)
- 504 - Gateway Timeout (request timeout)

## Testing

Run tests with:
```bash
npm test
```

Test coverage includes:
- ✅ Valid IMDb ID requests
- ✅ Invalid IMDb ID validation
- ✅ Movie not found scenarios
- ✅ Network error handling
- ✅ AI service fallback

## Environment Variables

Required:
- `OMDB_API_KEY` - OMDb API key
- `OPENAI_API_KEY` - OpenAI API key

Optional:
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (default: development)
- `FRONTEND_URL` - CORS origin (default: localhost:5173)

## Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## Rate Limiting Considerations

- OMDb free tier: 1,000 requests/day
- OpenAI: Pay per token
- Consider implementing Redis caching for production

## Security

- Environment variables for secrets
- Input validation and sanitization
- CORS configured properly
- Request timeouts to prevent hanging
- No sensitive data in error messages
