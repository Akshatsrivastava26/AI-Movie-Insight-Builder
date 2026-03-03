# Frontend - AI Movie Insight Builder

## Overview

Modern React application built with Vite and TypeScript, featuring a premium UI with Tailwind CSS and Framer Motion animations.

## Architecture

### Component Structure

```
components/
├── SearchInput.tsx       # IMDb ID input with validation
├── MovieCard.tsx         # Movie details display
├── SentimentBadge.tsx    # Sentiment indicator
├── LoadingSpinner.tsx    # Loading state
└── ErrorMessage.tsx      # Error display
```

### State Management

Uses React hooks for state management:
- `useState` - Local component state
- `useEffect` - Side effects (API calls)

For larger apps, consider:
- Context API for global state
- React Query for server state
- Zustand for client state

## Components

### SearchInput

**Props:**
- `onSearch: (imdbId: string) => void` - Search callback
- `isLoading: boolean` - Loading state

**Features:**
- Real-time validation
- Format checking
- Example IMDb IDs
- Disabled state during loading

### MovieCard

**Props:**
- `movie: MovieInsight` - Movie data

**Features:**
- Responsive grid layout
- Animated entrance
- Fallback poster image
- Sentiment badge integration

### SentimentBadge

**Props:**
- `sentiment: 'positive' | 'mixed' | 'negative'` - Sentiment type

**Features:**
- Color-coded badges
- Icons for each sentiment
- Consistent styling

## Styling

### Tailwind CSS

Custom theme configuration:
```js
colors: {
  primary: '#1a1a2e',    // Dark blue
  secondary: '#16213e',   // Darker blue
  accent: '#0f3460',      // Medium blue
  highlight: '#e94560',   // Red accent
}
```

### Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Grid layout adapts to screen size

## API Integration

### Service Layer

`services/api.ts` handles all backend communication:
- Axios client configuration
- Error handling
- Type-safe responses

### Error Handling

User-friendly error messages for:
- Network errors
- Invalid IMDb IDs
- Movie not found
- Timeout errors

## Testing

Run tests with:
```bash
npm test
```

Test coverage includes:
- ✅ Component rendering
- ✅ User interactions
- ✅ Validation logic
- ✅ Error states
- ✅ Loading states

## Performance

### Optimizations

- Code splitting with Vite
- Image lazy loading
- Tailwind CSS purging
- Tree shaking

### Bundle Size

Production build optimizations:
- Minification
- Compression (gzip)
- Asset optimization

## Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Deployment to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Configure environment variables in Vercel dashboard

### Deployment to Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add environment variables in Netlify dashboard

## Environment Variables

- `VITE_API_URL` - Backend API URL

**Note:** Vite requires `VITE_` prefix for environment variables.

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Color contrast compliance

## Future Enhancements

- Dark/light mode toggle
- Keyboard shortcuts
- Advanced search filters
- Movie comparison feature
- Share functionality
