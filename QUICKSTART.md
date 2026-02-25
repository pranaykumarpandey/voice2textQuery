# ⚡ Quick Start (5 Minutes)

## 1️⃣ Get API Key (2 mins)
- Go to https://console.anthropic.com
- Create API key
- Copy the key (starts with `sk-ant-`)

## 2️⃣ Set Environment Variable (1 min)
```bash
cd /Users/pranaypandey/Desktop/voice2textQuery
echo "ANTHROPIC_API_KEY=your_key_here" > .env
```
Replace `your_key_here` with your actual key!

## 3️⃣ Run Locally (1 min)
```bash
npm install -g netlify-cli  # One time only
netlify dev
```

## 4️⃣ Test It! (1 min)
- Open http://localhost:8888
- Click "Click to Speak"
- Ask: "What is the fee for computer science?"
- Listen to the answer!

## 🎯 Expected Flow

```
You: "What is the fee for computer science?"
    ↓
🎤 Recorded: "What is the fee for computer science?"
    ↓
🔍 Query Analysis: Type=fee, Search=computer science
    ↓
💾 Database Results: Found CS program with $45,000/year fee
    ↓
✅ Final Answer: "The fee for Computer Science is $45,000 per year..."
    ↓
🔊 Play Answer: Browser speaks the response
```

## 📦 Project Structure

```
voice2textQuery/
├── index.html              ← Frontend UI
├── script.js              ← Voice recording & playback
├── styles.css             ← Beautiful UI styling
├── netlify/
│   └── functions/
│       └── process-query.js   ← Claude API integration
├── data/
│   └── college-data.json  ← College database (edit this!)
├── netlify.toml           ← Netlify configuration
└── package.json           ← Dependencies
```

## 🎨 Customize College Data

Edit `data/college-data.json`:
```json
"college": {
  "name": "Your College Name",
  "phone": "+1-XXX-XXX-XXXX",
  "email": "admissions@yourschool.edu"
},
"courses": [
  {
    "name": "Your Course Name",
    "fee": "$XX,000 per year",
    "description": "Your description"
  }
]
```

Save and refresh browser - changes take effect immediately!

## 🚀 Deploy to Netlify (Free)

### Option 1: Using GitHub (Recommended)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/voice2textQuery.git
git push -u origin main
```

Then:
1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Select your GitHub repo
4. Netlify will ask for `ANTHROPIC_API_KEY` → Add it
5. Click Deploy!

### Option 2: Using Netlify CLI
```bash
netlify login
netlify deploy --prod
```

## ✅ What Works

✅ Voice input (Web Speech API - browser built-in)
✅ Speech-to-text conversion
✅ Query understanding (Claude AI)
✅ Database search (JSON-based)
✅ Result verification (Claude AI)
✅ Text-to-speech (browser Web Audio API)
✅ Mobile responsive

## 🎤 Example Questions

Try these:
- "What is the fee for computer science?"
- "Tell me about the facilities"
- "What courses do you offer?"
- "How can I contact the college?"
- "What is your location?"

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Microphone not working" | Check browser permissions, use Chrome/Edge |
| "API Key error" | Verify key in `.env` file |
| "Function not found" | Restart `netlify dev` |
| "Answer not playing" | Check if browser allows audio |

## 📊 Cost (Prototype)

- Netlify: **FREE** (generous free tier)
- Anthropic API: **Pay-as-you-go** (~$0.003 per 1K input tokens)
- Typical usage: **$5-20/month**

## 🎉 You're Ready!

Next steps:
1. Run `netlify dev`
2. Test on http://localhost:8888
3. Customize `college-data.json` with your info
4. Deploy to Netlify

---

**Questions?** Read `README.md` for full documentation or `SETUP.md` for detailed setup instructions.

**Happy building! 🚀**
