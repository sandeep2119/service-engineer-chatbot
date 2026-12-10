# 📋 RAG Chatbot - Project Index

## 🎯 Start Here

**New to this project?**
1. Read [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) - Overview of what was built
2. Read [QUICKSTART.md](./QUICKSTART.md) - Get running in 5 minutes
3. Visit http://localhost:3000 - Try it out!

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| [README.md](./README.md) | Complete documentation & features |
| [QUICKSTART.md](./QUICKSTART.md) | Quick start guide (5 minutes) |
| [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) | What was built & next steps |
| [INDEX.md](./INDEX.md) | This file - project navigation |

---

## 🗂️ Project Structure

```
rag-chatbot/
│
├── 📄 Core Files
│   ├── server.js              Backend server (Express.js)
│   ├── package.json           Project dependencies
│   ├── .env.example          API key template
│   └── .env                  Your API key (create this)
│
├── 📁 docs/                  Your documentation
│   ├── sample.md            Example documentation
│   ├── [your-docs].md       Add more .md files here
│   └── ...
│
├── 📁 public/                Frontend (browser)
│   └── index.html           Chat interface
│
└── 📁 node_modules/          Dependencies (auto-generated)
```

---

## 🚀 Running the Project

### Start Server
```bash
npm start
```

### Access Interface
```
http://localhost:3000
```

### Stop Server
Press `Ctrl + C` in terminal

---

## 🎨 Frontend

**File**: `public/index.html`

- Pure HTML/CSS/JavaScript
- No build step required
- ChatGPT-like interface
- Mobile responsive
- ~500 lines of code

**Features**:
- Real-time chat messaging
- Shows documentation sources
- Loading animations
- Responsive design

---

## ⚙️ Backend

**File**: `server.js`

- Express.js web framework
- Loads Markdown documentation
- Implements RAG (Retrieval-Augmented Generation)
- Claude API integration (optional)
- ~550 lines of code

**Main Functions**:
- `loadDocumentation()` - Load docs from /docs folder
- `chunkDocument()` - Split docs into searchable chunks
- `searchDocumentation()` - Find relevant content
- `/api/chat` endpoint - Process user queries
- `/api/health` endpoint - Server status

---

## 📚 Adding Documentation

1. Create `.md` files in `docs/` folder
2. Use Markdown format:
   ```markdown
   # Topic Title
   
   ## Subtopic
   Your content here...
   ```
3. Restart server - it loads automatically
4. Test with relevant questions

**Example files to create**:
- `troubleshooting.md` - Common issues & solutions
- `api-guide.md` - API documentation
- `deployment.md` - How to deploy
- `configuration.md` - Config options
- `faq.md` - Frequently asked questions

---

## 🧠 Enable AI (Claude API)

### Option 1: Get Free API Key
1. Visit https://console.anthropic.com
2. Sign up for free account
3. Create API key
4. Keep it safe & secret

### Option 2: Create `.env` File
```bash
# Copy from template
cp .env.example .env

# Edit .env and add your key
CLAUDE_API_KEY=sk-ant-...
```

### Option 3: Restart Server
```bash
npm start
```

Now responses will use Claude AI!

---

## 🔄 How RAG Works

### Retrieval-Augmented Generation (RAG)

```
User Question
     ↓
Search Documentation
     ↓
Find Relevant Chunks (top 3)
     ↓
Build Context
     ↓
Send to Claude AI (with context)
     ↓
Get Enhanced Response
     ↓
Display with Source Attribution
```

### Without Claude API
```
User Question
     ↓
Search Documentation
     ↓
Find Relevant Chunks
     ↓
Display Directly (simpler)
```

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| Claude Console | https://console.anthropic.com |
| Node.js Docs | https://nodejs.org/docs |
| Express Docs | https://expressjs.com |
| Markdown Guide | https://www.markdownguide.org |

---

## 💾 Configuration

### Environment Variables (.env)

```bash
# Claude API Key (optional)
# Leave blank for docs-only mode
CLAUDE_API_KEY=sk-ant-...

# Server port (default: 3000)
PORT=3000
```

### Code Configuration

**Edit `server.js` for**:
- Chunk size (default: 500 chars)
- Number of results (default: 3)
- System prompt for Claude
- API model selection

---

## 🧪 Testing

### Manual Testing

**Test health endpoint**:
```bash
curl http://localhost:3000/api/health
```

**Test chat endpoint**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is this service?"}'
```

**Test UI**: Open http://localhost:3000 in browser

---

## 📊 Performance Tips

1. **Optimize Documentation**
   - Keep docs clear and concise
   - Use consistent formatting
   - Avoid very large files

2. **Tune Search**
   - Adjust chunk size in `server.js`
   - Change number of results returned
   - Use clear keywords in docs

3. **API Performance**
   - Cache frequent responses
   - Monitor API quota usage
   - Consider rate limiting for production

---

## 🐛 Debugging

### Check Server Logs
```bash
npm start
# Look for messages like:
# - "Found X documentation files"
# - "RAG Chatbot Server running"
# - Any error messages
```

### Browser Console
- Open DevTools (F12)
- Look for CORS errors
- Check network requests

### Common Issues
| Problem | Check |
|---------|-------|
| Server won't start | Is port 3000 free? |
| No docs load | Are .md files in /docs? |
| API errors | Is .env configured? |
| Slow responses | Restart server |

---

## 🎓 Learning Resources

- **RAG Concept**: Search "Retrieval-Augmented Generation"
- **Claude API**: Visit console.anthropic.com/docs
- **Express.js**: https://expressjs.com
- **Frontend JS**: JavaScript async/await, Fetch API

---

## 🚀 Next Steps

1. ✅ Understand the structure (you're doing this!)
2. ✅ Add your documentation to `/docs`
3. ✅ Test with common questions
4. ✅ (Optional) Enable Claude API
5. ✅ Share with your team
6. ✅ Monitor and improve

---

## 📞 Quick Reference

```bash
# Install dependencies
npm install

# Start server
npm start

# Stop server
Ctrl + C

# Change port
PORT=8080 npm start

# Access UI
http://localhost:3000

# View health
http://localhost:3000/api/health
```

---

## ✨ What's Included

✅ Modern chat interface
✅ Document search
✅ RAG implementation
✅ Claude API integration
✅ Markdown support
✅ Mobile responsive
✅ No build step needed
✅ Sample documentation
✅ Full documentation

---

**You're all set! Start by reading QUICKSTART.md →**
