# 🚀 Setup & Deployment Guide

## ✅ Step 1: Get Your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up or login
3. Create a new API key
4. Copy the key (starts with `sk-ant-`)

## ✅ Step 2: Configure Environment Variables

```bash
# Create .env file in the project root
echo "ANTHROPIC_API_KEY=your_api_key_here" > .env
```

Replace `your_api_key_here` with your actual Anthropic API key.

## ✅ Step 3: Install Dependencies

```bash
# Already done! But if needed:
npm install
```

## ✅ Step 4: Test Locally

```bash
# Install Netlify CLI globally (if not already installed)
npm install -g netlify-cli

# Start local development server
netlify dev
```

This will:
- Start the frontend on `http://localhost:8888`
- Start serverless functions on `http://localhost:9999`
- Watch for file changes

### Test the Application:
1. Open http://localhost:8888 in your browser
2. Click "Click to Speak" button
3. Ask questions like:
   - "What is the fee for computer science?"
   - "Tell me about the facilities"
   - "What courses are available?"

**Expected Output:**
```
1. Your question appears (transcript)
2. Query analysis shows (intent type & search term)
3. Database results display matching data
4. Final answer is shown
5. Click "Play Answer" to hear the response
```

## ✅ Step 5: Customize College Data

Edit `data/college-data.json` to add your college's information:

```json
{
  "college": {
    "name": "Your College Name",
    "location": "City, State",
    "phone": "+1-XXX-XXX-XXXX",
    "email": "admissions@yourcollege.edu"
  },
  "courses": [
    {
      "id": "CS101",
      "name": "Computer Science",
      "duration": "4 years",
      "fee": "$45000 per year",
      "description": "Description here"
    }
    // ... add more courses
  ],
  "facilities": [
    {
      "name": "Library",
      "description": "Description",
      "hours": "8 AM - 10 PM"
    }
    // ... add more facilities
  ]
}
```

## ✅ Step 6: Deploy to Netlify

### Option A: Using Netlify CLI (Recommended)

```bash
# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod
```

Follow the prompts to connect your site.

### Option B: Using Git (Recommended for continuous deployment)

1. **Create GitHub Repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: College Voice Assistant"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/voice2textQuery.git
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Choose your repository
   - Click "Deploy"

3. **Set Environment Variables in Netlify:**
   - Go to Site Settings → Environment
   - Add `ANTHROPIC_API_KEY` with your key value
   - Redeploy the site

## 🔧 Troubleshooting Deployment

### Issue: "API Key is undefined"
**Solution:** Ensure `ANTHROPIC_API_KEY` is set in Netlify's environment variables:
- Site Settings → Environment → Environment variables
- Add `ANTHROPIC_API_KEY` with your actual key

### Issue: "Function not found"
**Solution:** Verify file structure:
```
netlify/functions/process-query.js  ✅ Must exist
data/college-data.json               ✅ Must exist
```

### Issue: "CORS errors"
**Solution:** Already configured in `netlify.toml`. Redeploy if still having issues.

## 📊 Project Structure

```
voice2textQuery/
├── index.html                    # Main frontend
├── styles.css                    # Frontend styles
├── script.js                     # Frontend logic (voice recording/playback)
├── netlify/
│   └── functions/
│       └── process-query.js      # Backend serverless function
├── data/
│   └── college-data.json         # College database
├── netlify.toml                  # Netlify configuration
├── package.json                  # Dependencies
├── .env.example                  # Environment template
├── README.md                     # Full documentation
└── SETUP.md                      # This file
```

## 🧪 Testing the Backend Function Locally

```bash
# While `netlify dev` is running, test with curl:
curl -X POST http://localhost:9999/.netlify/functions/process-query \
  -H "Content-Type: application/json" \
  -d '{"transcript": "What is the fee for computer science?"}'
```

Expected response:
```json
{
  "success": true,
  "transcript": "What is the fee for computer science?",
  "query_intent": {
    "query_type": "fee",
    "search_term": "computer science",
    "question": "..."
  },
  "search_results": { ... },
  "verified_response": "The fee for Computer Science is..."
}
```

## 🎯 What Each File Does

| File | Purpose |
|------|---------|
| `index.html` | UI with microphone button, result displays |
| `styles.css` | Beautiful gradient UI with animations |
| `script.js` | Voice recording, API calls, text-to-speech |
| `process-query.js` | Claude API integration, database search |
| `college-data.json` | All college information |

## 📱 Test on Mobile

1. Deploy to Netlify
2. Open the Netlify URL on your phone
3. Grant microphone permission when prompted
4. Test voice input (works on most modern browsers)

## 🔒 Security Notes

- API key is never exposed in frontend code
- All sensitive processing happens in backend functions
- Database queries are validated before execution
- Environment variables are secure in Netlify

## 📈 Next Steps

After deployment:

1. **Monitor Performance:**
   - Check Netlify Analytics
   - Review Function logs in Netlify Dashboard

2. **Iterate & Improve:**
   - Add more college data to `college-data.json`
   - Customize the Claude prompts in `process-query.js`
   - Add custom CSS branding in `styles.css`

3. **Share:**
   - Share the Netlify URL with others
   - Works on desktop and mobile browsers

## 💰 Cost Estimation

- **Netlify**: Free tier includes generous serverless function limits
- **Anthropic API**: Pay per token (~$0.003 per 1K input tokens)
- **Rough Monthly Cost**: $5-20 depending on usage

## 🆘 Need Help?

1. Check the README.md for comprehensive documentation
2. Review Netlify logs: `netlify functions:list`
3. Check Anthropic API documentation: https://docs.anthropic.com
4. Verify .env file exists and has the correct API key

---

**You're all set! Happy deploying! 🎉**
