# 🚀 Quick Start Guide - RAG Chatbot

## 5-Minute Setup

### Step 1: Check Prerequisites ✅
```bash
node --version   # Should be 14+
npm --version    # Should be 6+
```

### Step 2: Install Dependencies 📦
```bash
npm install
```

### Step 3: Start the Server 🚀
```bash
npm start
```

You should see:
```
🤖 RAG Chatbot Server running on http://localhost:3000
📚 Documentation loaded: 1 files
🔑 Claude API: Not configured (docs-only mode)
```

### Step 4: Open in Browser 🌐
```
http://localhost:3000
```

✅ **Done!** Your chatbot is ready to use.

---

## 📚 Adding Your Documentation

1. Create Markdown files (`.md`) in the `docs/` folder
2. The bot automatically loads all files
3. Example:

```markdown
# My Service Documentation

## Troubleshooting

### Issue: Service won't start
Solution: Check if port 8080 is already in use...
```

4. Restart the server - it loads new files automatically

---

## 🧠 Enable Claude AI (Optional)

For smarter AI-powered responses:

1. Get API key: https://console.anthropic.com
2. Create `.env` file:
   ```
   CLAUDE_API_KEY=sk-ant-...
   ```
3. Restart the server
4. That's it! Now responses will use Claude AI.

---

## 🧪 Test Your Setup

Try asking your chatbot:
- "What should I do if the service is not responding?"
- "Where are the configuration files?"
- "How do I backup the system?"

Each answer includes the source documentation used.

---

## 📱 Access from Other Devices

Replace `localhost` with your computer's IP:
```
http://YOUR_IP:3000
```

Find your IP:
- **Windows**: Run `ipconfig` and look for "IPv4 Address"
- **Mac/Linux**: Run `hostname -I` or `ifconfig`

---

## ⚙️ Configuration

### Change Port
```bash
PORT=8080 npm start
```

### Advanced Settings
Edit `server.js`:
- **Search chunk size**: Line with `chunkDocument(content, 500)`
- **Number of results**: Line with `.slice(0, 3)`
- **System prompt**: Look for the system message in Claude API call

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Server not running" | Make sure you ran `npm start` |
| No documentation found | Add `.md` files to `/docs` folder and restart |
| Port 3000 in use | Use different port: `PORT=3001 npm start` |
| Claude errors | Check API key in `.env` file |

---

## 📂 Project Files

```
rag-chatbot/
├── server.js          ← Backend (Node.js/Express)
├── package.json       ← Dependencies
├── .env              ← Your API key (optional)
├── docs/             ← Your documentation
│   └── sample.md     ← Example doc
└── public/           ← Frontend
    └── index.html    ← Chat interface
```

---

## 🎯 Next Steps

1. ✅ Add your documentation to `/docs` folder
2. ✅ Test with common questions your team asks
3. ✅ (Optional) Add Claude API key for AI responses
4. ✅ Share the URL with your team!

---

**Questions?** Check the main README.md for detailed documentation.
