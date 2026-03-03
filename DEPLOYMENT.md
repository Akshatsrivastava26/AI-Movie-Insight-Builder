# Deployment Guide - AI Movie Insight Builder

Complete step-by-step guide for deploying both frontend and backend to production.

---

## 📋 Pre-Deployment Checklist

- [ ] OMDb API key obtained
- [ ] OpenAI API key obtained
- [ ] GitHub repository created
- [ ] Code tested locally
- [ ] Environment variables documented

---

## 🔧 Backend Deployment

### Option 1: Deploy to Render (Recommended)

#### Step 1: Prepare Repository

1. Ensure your code is pushed to GitHub
2. Verify `backend/package.json` has correct scripts:
```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

#### Step 2: Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub

#### Step 3: Create Web Service

1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure service:
   - **Name:** `ai-movie-insight-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`

#### Step 4: Configure Environment Variables

In Render dashboard, add:
```
PORT=5000
NODE_ENV=production
OMDB_API_KEY=your_omdb_api_key
OPENAI_API_KEY=your_openai_api_key
FRONTEND_URL=https://your-frontend-url.vercel.app
```

**Note:** You'll update `FRONTEND_URL` after deploying frontend

#### Step 5: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment (5-10 minutes)
3. Note your backend URL: `https://ai-movie-insight-backend.onrender.com`

#### Step 6: Test Backend

```bash
curl https://your-backend-url.onrender.com/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-03-15T10:30:00.000Z",
  "environment": "production"
}
```

---

### Option 2: Deploy to Railway

#### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub

#### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your repository

#### Step 3: Configure Service

1. Click **"Add variables"**
2. Add environment variables:
```
OMDB_API_KEY=your_key
OPENAI_API_KEY=your_key
FRONTEND_URL=https://your-frontend-url.vercel.app
```

3. In Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`

#### Step 4: Deploy

Railway automatically deploys. Your URL will be:
```
https://your-project.railway.app
```

---

## 🎨 Frontend Deployment

### Deploy to Vercel (Recommended)

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Navigate to Frontend

```bash
cd frontend
```

#### Step 3: Deploy

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Your account
- **Link to existing project?** No
- **Project name?** ai-movie-insight-frontend
- **Directory?** ./
- **Override settings?** No

#### Step 4: Configure Environment Variables

After first deployment, add environment variable:

```bash
vercel env add VITE_API_URL production
```

Enter your backend URL:
```
https://your-backend-url.onrender.com
```

#### Step 5: Redeploy with Environment Variables

```bash
vercel --prod
```

Your frontend will be live at:
```
https://ai-movie-insight-frontend.vercel.app
```

---

### Alternative: Deploy to Netlify

#### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

#### Step 2: Build Locally

```bash
cd frontend
npm run build
```

#### Step 3: Deploy

```bash
netlify deploy --prod --dir=dist
```

#### Step 4: Configure Environment Variables

In Netlify dashboard:
1. Go to **Site settings** → **Environment variables**
2. Add `VITE_API_URL` with your backend URL

#### Step 5: Redeploy

```bash
netlify deploy --prod --dir=dist
```

---

## 🔄 Update Backend with Frontend URL

### For Render:

1. Go to Render dashboard
2. Select your backend service
3. Go to **Environment**
4. Update `FRONTEND_URL` with your Vercel/Netlify URL
5. Click **"Save Changes"**
6. Service will automatically redeploy

### For Railway:

1. Go to Railway dashboard
2. Select your project
3. Click **Variables**
4. Update `FRONTEND_URL`
5. Redeploy manually if needed

---

## ✅ Post-Deployment Verification

### 1. Test Backend Health

```bash
curl https://your-backend-url.com/health
```

### 2. Test Movie API

```bash
curl https://your-backend-url.com/api/movie/tt0133093
```

### 3. Test Frontend

1. Open your frontend URL in browser
2. Enter IMDb ID: `tt0133093`
3. Verify movie data loads
4. Check AI sentiment displays correctly

### 4. Test CORS

Open browser console on frontend and check for CORS errors. Should be none.

---

## 🐛 Common Deployment Issues

### Issue: Backend Build Fails

**Error:** `Cannot find module 'typescript'`

**Solution:**
```bash
# Add to backend/package.json
"devDependencies": {
  "typescript": "^5.3.3"
}
```

---

### Issue: Frontend Can't Connect to Backend

**Error:** `Network Error` or `CORS Error`

**Solution:**
1. Verify `VITE_API_URL` is set correctly
2. Check backend `FRONTEND_URL` includes your frontend domain
3. Ensure both are using `https://`

---

### Issue: Environment Variables Not Loading

**Error:** `Missing required environment variables`

**Solution:**
- Render: Check Environment tab, variables must not have quotes
- Vercel: Use Vercel CLI or dashboard to add variables
- Railway: Check Variables section, redeploy after changes

---

### Issue: OpenAI API Errors

**Error:** `Insufficient credits` or `Invalid API key`

**Solution:**
1. Verify OpenAI API key is correct
2. Check you have credits: [platform.openai.com](https://platform.openai.com)
3. The app will use fallback sentiment if AI fails

---

### Issue: OMDb API Limit Exceeded

**Error:** `Request limit reached`

**Solution:**
- Free tier: 1,000 requests/day
- Wait for limit reset (daily)
- Or upgrade to paid plan

---

## 📊 Monitoring

### Backend Monitoring (Render)

1. View logs: Dashboard → Logs tab
2. Check metrics: Dashboard → Metrics
3. Set up alerts: Dashboard → Notifications

### Frontend Monitoring (Vercel)

1. View deployments: Dashboard → Deployments
2. Check analytics: Dashboard → Analytics
3. Monitor errors: Integrate with Sentry (optional)

---

## 🔐 Security Best Practices

1. **Never commit `.env` files** to Git
2. **Rotate API keys** regularly
3. **Use environment variables** for all secrets
4. **Enable HTTPS** (automatic on Render/Vercel)
5. **Monitor API usage** to prevent unexpected charges
6. **Set up rate limiting** for production (optional)

---

## 💰 Cost Estimates

### Free Tier Usage

- **Render:** Free tier includes 750 hours/month
- **Vercel:** Unlimited hobby projects
- **OMDb API:** 1,000 requests/day free
- **OpenAI:** Pay per token (~$0.001 per request)

### Monthly Costs (Estimated)

- Backend hosting: **$0-7** (Render free tier or hobby)
- Frontend hosting: **$0** (Vercel free tier)
- OMDb API: **$0** (free tier usually sufficient)
- OpenAI API: **$5-20** (depending on usage)

**Total:** ~$5-27/month

---

## 🚀 CI/CD Setup (Optional)

### GitHub Actions for Auto-Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          cd frontend
          vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

Add `VERCEL_TOKEN` to GitHub Secrets.

---

## 📝 Deployment Checklist

After deployment, verify:

- [ ] Backend health endpoint returns 200
- [ ] Backend movie endpoint returns data
- [ ] Frontend loads without errors
- [ ] Can search for movies
- [ ] AI sentiment displays correctly
- [ ] Error states work properly
- [ ] Mobile responsive works
- [ ] CORS configured correctly
- [ ] HTTPS enabled on both services
- [ ] Environment variables set correctly

---

## 🎉 Success!

Your app is now live! Share your deployment:

- Frontend: `https://your-frontend.vercel.app`
- Backend: `https://your-backend.onrender.com`

---

## 📞 Support Resources

- **Render Docs:** [render.com/docs](https://render.com/docs)
- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Railway Docs:** [docs.railway.app](https://docs.railway.app)
- **OMDb API:** [omdbapi.com](http://www.omdbapi.com)
- **OpenAI API:** [platform.openai.com/docs](https://platform.openai.com/docs)
