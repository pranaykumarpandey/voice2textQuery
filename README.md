# 🎓 College Voice Information Assistant

A full-stack web application that converts voice queries into database searches and generates voice responses. Perfect for college inquiry systems!

## 🎯 Features

- **Voice Input**: Record your question using the browser's Web Speech API
- **Smart Query Processing**: Claude AI converts speech to database queries
- **Database Search**: Searches college information (courses, fees, facilities, etc.)
- **LLM Verification**: Claude verifies results and formats conversational responses
- **Voice Output**: Text-to-speech synthesis to play the answer

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│           Frontend (HTML/CSS/JS)                │
│  - Voice Recording (Web Speech API)             │
│  - Voice Playback (Web Audio API)               │
│  - UI Display & Status Updates                  │
└──────────────────┬──────────────────────────────┘
                   │ (HTTP POST)
                   ▼
┌─────────────────────────────────────────────────┐
│     Netlify Functions (Node.js Backend)         │
│  - Intent Recognition (Claude API)              │
│  - Database Query Execution                     │
│  - Result Verification (Claude API)             │
│  - Response Formatting                          │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ College Database     │
        │ (JSON File)          │
        └──────────────────────┘
```

## 📦 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Netlify Functions
- **AI**: Claude 3.5 Sonnet (Anthropic API)
- **Voice**: Web Speech API (built-in browser)
- **Hosting**: Netlify (Static + Serverless Functions)
- **Database**: JSON-based (easily scalable to SQL/MongoDB)

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- Netlify CLI: `npm install -g netlify-cli`
- Anthropic API Key (get from https://console.anthropic.com)

### 2. Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your Anthropic API key
ANTHROPIC_API_KEY=sk-ant-xxx...
```

### 3. Local Development

```bash
# Start local dev server with Netlify Functions
netlify dev

# Server will be available at http://localhost:8888
```

The CLI will also start a local instance of the serverless functions.

### 4. Testing

1. Open http://localhost:8888 in your browser
2. Click "Click to Speak" button
3. Ask a question like:
   - "What is the fee for computer science?"
   - "Tell me about the facilities"
   - "What courses do you offer?"
   - "How can I contact admissions?"

## 📋 Supported Queries

The system can handle questions about:

### Courses & Fees
- "What is the fee for Computer Science?"
- "How much does engineering cost?"
- "Tell me about Data Science program"

### Facilities
- "What facilities does the college have?"
- "Tell me about the library"
- "What sports facilities are available?"

### Admissions
- "What is the application deadline?"
- "What documents do I need?"

### Contact
- "How can I contact the college?"
- "What is your phone number?"

## 🗄️ College Database

The database is stored in `data/college-data.json` with:

```json
{
  "college": { name, location, phone, email },
  "courses": [ { id, name, duration, fee, description } ],
  "facilities": [ { name, description, hours } ],
  "admissions": { deadline, required_docs, processing_time }
}
```

**To customize**, edit `data/college-data.json` with your college's information.

## 🌐 Deploy to Netlify

### Option 1: Using Netlify CLI

```bash
# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Using Git

1. Push code to GitHub
2. Connect repo to Netlify
3. Set environment variable `ANTHROPIC_API_KEY` in Netlify settings
4. Auto-deploy on push

## 📊 How It Works

### Flow Diagram

```
1. User speaks into microphone
            ↓
2. Web Speech API converts to text
            ↓
3. Send transcript to backend
            ↓
4. Claude extracts intent & search term
            ↓
5. Search college database
            ↓
6. Claude verifies results & formats response
            ↓
7. Send response back to frontend
            ↓
8. Browser speaks the answer using Web Audio API
```

### Example Query Processing

**User Question**: "What is the fee for computer science?"

1. **Speech to Text**: "What is the fee for computer science?"
2. **Intent Extraction**:
   - Type: "fee"
   - Search Term: "computer science"
3. **Database Search**: Finds CS course with fee "$45000 per year"
4. **Verification**: Claude formats as natural response
5. **Response**: "The fee for Computer Science is $45,000 per year, and it's a 4-year program..."
6. **Audio Output**: Browser speaks the response

## 🛠️ Customization

### Add More Courses/Facilities
Edit `data/college-data.json` to add your college's data.

### Change Query Logic
Edit `netlify/functions/process-query.js` to modify how queries are processed:

```javascript
// searchDatabase() function handles all database queries
function searchDatabase(collegeData, queryType, searchTerm) {
    // Add your custom logic here
}
```

### Improve Intent Recognition
The system uses Claude to understand queries. Modify the prompt in the intent extraction section for better results.

### Add Authentication
Currently it's open access. To add authentication:

```javascript
// Add to netlify/functions/process-query.js
if (!event.headers['authorization']) {
    return { statusCode: 401, body: JSON.stringify({ error: 'Unauthorized' }) };
}
```

## 🔧 Troubleshooting

### Microphone not working?
- Check browser permissions for microphone access
- Try a different browser (Chrome/Edge work best)
- Ensure HTTPS (microphone access requires secure context)

### API Key error?
- Verify your Anthropic API key in `.env`
- Check your account has sufficient credits
- API key format should be `sk-ant-...`

### Function not executing?
- Check `netlify dev` console for errors
- Ensure `ANTHROPIC_API_KEY` is set
- Verify `netlify/functions/process-query.js` exists

### Speech synthesis not working?
- Not all browsers support Web Speech API
- Try Chrome, Edge, or Safari (latest versions)
- Some languages may not be supported

## 📱 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Speech Recognition | ✅ | ✅ | ✅ | ✅ |
| Text-to-Speech | ✅ | ✅ | ✅ | ✅ |
| Required APIs | ✅ | ✅ | ✅ | ✅ |

## 💡 Future Enhancements

- [ ] Store conversation history
- [ ] Multi-language support
- [ ] Real database integration (PostgreSQL/MongoDB)
- [ ] Student authentication system
- [ ] Appointment booking system
- [ ] Email notifications
- [ ] Admin dashboard for managing content
- [ ] Analytics on frequently asked questions

## 📝 API Reference

### POST `/.netlify/functions/process-query`

**Request:**
```json
{
  "transcript": "What is the fee for computer science?"
}
```

**Response:**
```json
{
  "success": true,
  "transcript": "What is the fee for computer science?",
  "query_intent": {
    "query_type": "fee",
    "search_term": "computer science",
    "question": "..."
  },
  "search_results": {
    "found": true,
    "data": { ... },
    "type": "fee"
  },
  "verified_response": "The fee for Computer Science is..."
}
```

## 📄 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

This is a prototype. Feel free to extend and customize it for your needs!

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Netlify Functions logs: `netlify functions:list`
3. Check Anthropic API documentation: https://docs.anthropic.com

---

**Happy Building! 🚀**
# voice2textQuery
