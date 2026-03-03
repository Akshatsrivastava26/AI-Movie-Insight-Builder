# Quick Start Guide

Get the AI Movie Insight Builder running in 5 minutes!

## 🎯 Prerequisites

- Node.js v18+ installed
- npm or yarn
- Text editor (VS Code recommended)

## 🚀 Quick Setup

### 1. Get API Keys (2 minutes)

#### OMDb API Key
1. Visit: http://www.omdbapi.com/apikey.aspx
2. Choose FREE tier (1,000 requests/day)
3. Enter email and activate via email link
4. Copy your API key

#### OpenAI API Key
1. Visit: https://platform.openai.com/api-keys
2. Sign up or log in
3. Create new secret key
4. Copy your API key

### 2. Backend Setup (1 minute)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Edit .env and add your API keys
notepad .env
```

Add your keys to `.env`:
```env
OMDB_API_KEY=your_omdb_key_here
OPENAI_API_KEY=your_openai_key_here
```

```bash
# Start backend server
npm run dev
```

✅ Backend running at: http://localhost:5000

### 3. Frontend Setup (1 minute)

Open a NEW terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Start frontend server
npm run dev
```

✅ Frontend running at: http://localhost:5173

### 4. Test It Out! (1 minute)

1. Open http://localhost:5173 in your browser
2. Enter IMDb ID: `tt0133093` (The Matrix)
3. Click "Get Movie Insights"
4. See the magic! 🎬✨

## 🧪 Try These Movies

- `tt0133093` - The Matrix (1999)
- `tt0111161` - The Shawshank Redemption (1994)
- `tt0468569` - The Dark Knight (2008)
- `tt0110912` - Pulp Fiction (1994)
- `tt1375666` - Inception (2010)

## ✅ Verify Everything Works

### Check Backend Health
Open: http://localhost:5000/health

Should see:
```json
{
  "status": "ok",
  "timestamp": "...",
  "environment": "development"
}
```

### Check Backend API
Open: http://localhost:5000/api/movie/tt0133093

Should see movie data with AI sentiment.

## 🐛 Troubleshooting

### Backend won't start?

**"Missing required environment variables"**
- Make sure `.env` file exists in `backend/` folder
- Check API keys are added without quotes
- No spaces around `=` sign

**"Port 5000 already in use"**
- Change `PORT=5000` to `PORT=5001` in `.env`
- Update frontend `.env` to `VITE_API_URL=http://localhost:5001`

### Frontend can't connect?

**"Cannot connect to server"**
- Ensure backend is running (check terminal)
- Verify backend URL in frontend `.env`
- Check no CORS errors in browser console

### Movie not found?

**"Movie not found" error**
- Verify IMDb ID exists on imdb.com
- Check OMDb API key is correct
- Ensure format is `tt` + 7-10 digits

## 📁 Project Structure

```
AI Movie Insight Builder/
├── backend/           ← Backend API (Port 5000)
│   ├── src/
│   ├── .env          ← Add your API keys here!
│   └── package.json
│
├── frontend/          ← Frontend UI (Port 5173)
│   ├── src/
│   ├── .env          ← Backend URL here!
│   └── package.json
│
└── README.md         ← Full documentation
```

## 🎓 Next Steps

1. ✅ **Read README.md** - Comprehensive documentation
2. 🧪 **Run tests** - `npm test` in both folders
3. 🎨 **Customize** - Modify colors in `tailwind.config.js`
4. 🚀 **Deploy** - See `DEPLOYMENT.md` for production guide

## 💡 Tips

- Keep both terminals open (backend + frontend)
- Use different browsers for testing
- Check browser console for any errors
- Monitor backend terminal for API logs

## 🎉 You're Ready!

Start exploring movies with AI-powered insights!

Need help? Check the main README.md for detailed documentation.
