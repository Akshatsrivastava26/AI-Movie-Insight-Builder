# Setup Instructions - Step by Step

Follow these steps in order to get the project running.

## ✅ Step 1: Install Node.js

### Check if Node.js is installed:
```bash
node --version
```

If you see a version number (v18.0.0 or higher), you're good! Skip to Step 2.

### If not installed:
1. Visit: https://nodejs.org
2. Download the LTS version (recommended)
3. Run the installer
4. Restart your terminal
5. Verify: `node --version`

---

## ✅ Step 2: Get OMDb API Key (Free)

### Why?
OMDb provides movie data (title, cast, rating, plot)

### Steps:
1. Visit: http://www.omdbapi.com/apikey.aspx
2. Select "FREE! (1,000 daily limit)"
3. Enter your email
4. Check your email for activation link
5. Click the activation link
6. Copy your API key (looks like: abc12345)

**Save this key - you'll need it in Step 4!**

---

## ✅ Step 3: Get OpenAI API Key

### Why?
OpenAI powers the AI sentiment analysis

### Steps:
1. Visit: https://platform.openai.com
2. Sign up or log in
3. Click your profile → "View API keys"
4. Click "Create new secret key"
5. Name it "Movie Insight Builder"
6. Copy the key (starts with sk-)

**IMPORTANT:** Copy now! You can't see it again.

**Note:** You'll need to add credits ($5-10 recommended)
- Go to: https://platform.openai.com/account/billing
- Add payment method and purchase credits

**Save this key - you'll need it in Step 4!**

---

## ✅ Step 4: Setup Backend

### 4.1 Open Terminal in Backend Folder
```bash
cd backend
```

### 4.2 Install Dependencies
```bash
npm install
```

This will take 1-2 minutes. You'll see a progress bar.

### 4.3 Create Environment File

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

### 4.4 Edit Environment File

**Windows:**
```bash
notepad .env
```

**Mac/Linux:**
```bash
nano .env
```

### 4.5 Add Your API Keys

Replace the placeholder text:

```env
PORT=5000
NODE_ENV=development

# Replace with your actual OMDb API key
OMDB_API_KEY=abc12345

# Replace with your actual OpenAI API key
OPENAI_API_KEY=sk-...

FRONTEND_URL=http://localhost:5173
```

**Important:**
- No quotes around values
- No spaces around = sign
- Keep PORT and FRONTEND_URL as shown

### 4.6 Save and Close
- **Notepad:** File → Save, then close
- **Nano:** Ctrl+X, then Y, then Enter

### 4.7 Start Backend Server
```bash
npm run dev
```

**Success looks like:**
```
🚀 Server running on port 5000
📝 Environment: development
🌐 CORS enabled for: http://localhost:5173
✅ Health check: http://localhost:5000/health
```

**Keep this terminal open!** Backend must stay running.

---

## ✅ Step 5: Setup Frontend

### 5.1 Open NEW Terminal

**Important:** Don't close the backend terminal!

**Windows:**
- Press Windows key
- Type "PowerShell"
- Open Windows PowerShell

**Mac:**
- Press Cmd+Space
- Type "Terminal"
- Press Enter

### 5.2 Navigate to Frontend
```bash
cd "c:\Users\aksha\Desktop\AI Movie Insight Builder\frontend"
```

### 5.3 Install Dependencies
```bash
npm install
```

This will take 2-3 minutes.

### 5.4 Create Environment File

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

### 5.5 Edit Environment File (Optional)

The default should work, but you can customize:

```bash
notepad .env
```

Should contain:
```env
VITE_API_URL=http://localhost:5000
```

Only change this if you changed the backend PORT.

### 5.6 Start Frontend Server
```bash
npm run dev
```

**Success looks like:**
```
  VITE v5.1.6  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Keep this terminal open too!**

---

## ✅ Step 6: Test the Application

### 6.1 Open Browser
Your browser should automatically open to:
```
http://localhost:5173
```

If not, manually open that URL.

### 6.2 Test with Example Movie

1. In the input field, enter: `tt0133093`
2. Click "Get Movie Insights"
3. Wait 5-10 seconds
4. You should see The Matrix movie data!

### 6.3 What You Should See
- Movie poster
- Title: "The Matrix"
- Year: 1999
- Rating: 8.7
- Cast members
- Plot summary
- AI-generated sentiment (green "Positive" badge)
- Sentiment summary

---

## ✅ Step 7: Try More Movies

Test these IMDb IDs:

- `tt0111161` - The Shawshank Redemption
- `tt0468569` - The Dark Knight  
- `tt0110912` - Pulp Fiction
- `tt1375666` - Inception
- `tt0137523` - Fight Club

---

## 🐛 Troubleshooting

### Backend won't start

**Error:** "Missing required environment variables"
- **Fix:** Check your `.env` file in backend folder
- Make sure API keys are added
- No quotes around values

**Error:** "Port 5000 already in use"
- **Fix:** Another program is using port 5000
- In backend `.env`, change: `PORT=5001`
- In frontend `.env`, change: `VITE_API_URL=http://localhost:5001`
- Restart both servers

### Frontend won't start

**Error:** "Cannot find module"
- **Fix:** Delete `node_modules` folder
- Run `npm install` again

### Can't connect to backend

**Error in browser:** "Cannot connect to server"
- **Fix:** 
  1. Check backend terminal - is it still running?
  2. Check backend URL in frontend `.env`
  3. Make sure it's `http://localhost:5000` (not https)

### Movie not found

**Error:** "Movie not found"
- **Fix:**
  1. Verify the IMDb ID exists on imdb.com
  2. Format must be `tt` + 7-10 digits
  3. Check OMDb API key is correct

### AI sentiment not working

**Symptom:** Basic sentiment instead of detailed AI summary
- **Possible causes:**
  1. OpenAI API key invalid
  2. No credits in OpenAI account
  3. API rate limit exceeded
- **Fix:**
  1. Check OpenAI API key
  2. Add credits: https://platform.openai.com/account/billing
  3. Wait if rate limited

---

## 📝 What's Running

After successful setup, you should have:

### Terminal 1 (Backend)
```
Location: c:\Users\aksha\Desktop\AI Movie Insight Builder\backend
Command: npm run dev
Port: 5000
Status: Must stay open
```

### Terminal 2 (Frontend)
```
Location: c:\Users\aksha\Desktop\AI Movie Insight Builder\frontend
Command: npm run dev
Port: 5173
Status: Must stay open
```

### Browser
```
URL: http://localhost:5173
Shows: Movie search interface
```

---

## 🎯 Quick Commands Reference

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Stop Servers
Press `Ctrl+C` in the terminal

---

## ✅ Setup Complete!

You now have:
- ✅ Node.js installed
- ✅ OMDb API key configured
- ✅ OpenAI API key configured
- ✅ Backend running on port 5000
- ✅ Frontend running on port 5173
- ✅ Application tested and working

---

## 📚 Next Steps

1. **Read Documentation**
   - Main README.md - Complete project overview
   - ARCHITECTURE.md - System design diagrams
   - DEPLOYMENT.md - Production deployment guide

2. **Explore the Code**
   - Backend: `backend/src/`
   - Frontend: `frontend/src/`

3. **Run Tests**
   - Backend: `cd backend && npm test`
   - Frontend: `cd frontend && npm test`

4. **Customize**
   - Change colors in `frontend/tailwind.config.js`
   - Add features
   - Deploy to production

---

## 🎉 Enjoy!

You're all set to explore movies with AI-powered insights!

Need help? Check the main README.md for detailed documentation.
