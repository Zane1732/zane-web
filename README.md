# ZANE Cloud Web - Backend

Backend serverless functions for Hyperbeam cloud browser integration, optimized for Vercel deployment.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Vercel account
- Hyperbeam API key

### Local Development

1. **Clone and setup:**
```bash
git clone <your-repo-url>
cd <your-repo-name>
npm install -g vercel
```

2. **Configure environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and add your Hyperbeam API key:
```
HYPERBEAM_API_KEY=sk_test_YourActualKeyHere
```

3. **Run locally:**
```bash
vercel dev
```

The API will be available at `http://localhost:3000`

## 📦 Deployment to Vercel

### Method 1: Deploy via GitHub (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure environment variables (see below)
   - Deploy!

3. **Set Environment Variables in Vercel:**
   - In your Vercel project dashboard, go to Settings → Environment Variables
   - Add: `HYPERBEAM_API_KEY` = `your_actual_key_here`
   - Save and redeploy

### Method 2: Deploy via Vercel CLI

```bash
vercel login
vercel

# Follow prompts, then set environment variable:
vercel env add HYPERBEAM_API_KEY

# Deploy to production:
vercel --prod
```

## 🔧 API Endpoints

### POST /api/create-session
Creates a new Hyperbeam virtual browser session.

**Request:**
```json
{
  "url": "https://example.com" // optional
}
```

**Response:**
```json
{
  "sessionId": "abc123...",
  "embedUrl": "https://...",
  "adminToken": "token123..."
}
```

### POST /api/destroy-session
Destroys an existing Hyperbeam session.

**Request:**
```json
{
  "sessionId": "abc123..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Session destroyed successfully"
}
```

## 🔒 Security Checklist

- ✅ **Never commit `.env` file** - Always use `.env.example` as template
- ✅ **API key is server-side only** - Never exposed to client
- ✅ **CORS configured** - Adjust allowed origins in production
- ⚠️ **Add rate limiting** - Consider implementing rate limits for production
- ⚠️ **Add authentication** - Implement user auth before production deployment
- ⚠️ **Monitor usage** - Track Hyperbeam API usage to avoid unexpected costs

## 📁 Project Structure

```
.
├── api/
│   ├── create-session.js    # Create Hyperbeam session endpoint
│   └── destroy-session.js   # Destroy Hyperbeam session endpoint
├── public/                  # Frontend files (see frontend docs)
├── vercel.json              # Vercel configuration
├── .env.example             # Environment variables template
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## 🎨 Frontend Integration

The backend is designed to work with the ZANE Cloud Web frontend. Frontend files should be placed in the `public/` directory.

**Frontend API calls example:**
```javascript
// Create session
const response = await fetch('/api/create-session', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://google.com' })
});
const data = await response.json();

// Destroy session
await fetch('/api/destroy-session', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId: data.sessionId })
});
```

## 🐛 Troubleshooting

**Issue: "API key not set" error**
- Solution: Ensure `HYPERBEAM_API_KEY` is set in Vercel environment variables

**Issue: CORS errors**
- Solution: Check CORS headers in API functions, adjust allowed origins

**Issue: Session creation fails**
- Solution: Verify Hyperbeam API key is valid and has credits

## 📝 Notes

- **Rate Limiting:** Consider implementing rate limiting in production to prevent abuse
- **Monitoring:** Set up logging/monitoring to track API usage
- **Costs:** Each Hyperbeam session has associated costs - monitor your usage
- **Session Cleanup:** Implement automatic session cleanup for abandoned sessions

## 🔗 Resources

- [Hyperbeam Documentation](https://docs.hyperbeam.com)
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/concepts/functions/serverless-functions)

---

**Built for ZANE Cloud Web** - Power of Cloud Browsing by ZANE
