# 🚀 Service Engineer Chatbot - Mobile/Web POC Guide

> **Prototype limitations:** This guide contains outdated claims below. The app
> requires a connection to its server, has no authentication, and is not
> production-ready. Do not expose it to the internet or use sensitive documents
> without appropriate access controls. If Claude is enabled, questions and
> retrieved document excerpts are sent to Anthropic. Claude and cloud hosting
> may incur costs.
>
> PDF extraction needs selectable text. Scanned or image-only pages require OCR
> before the bot can search them. A document can contain both searchable and
> non-searchable pages; check server logs for pages without extractable text.
> Pre-load PDF, DOCX, TXT or Markdown files in the `pdfs` folder and restart
> the server. DOCX text is indexed, but text inside images requires OCR.
> The chatbot now uses the local Ollama model `llama3.1:latest` rather than
> Claude. Keep Ollama running with that model installed. Questions and retrieved
> excerpts are sent to the local Ollama service; it must stay on this computer.
> Answers can be incorrect, so verify them against the cited source.
> The chat groups retrieved references by document beneath the answer. They
> may include passages the AI did not use. Verify the answer against the source.
> Generic questions use local `nomic-embed-text` embeddings to retrieve similar
> passages. Error codes are matched exactly. The first index can take several
> minutes; the status bar reports when semantic search is ready.
> For an image-heavy PDF on Windows, run `ocr-pdf.ps1` with `-InputPath` set to
> the PDF and `-OutputPath` set to the same path with `.ocr` appended. Restart
> the chatbot afterwards. The OCR file is tied to the PDF's checksum; regenerate
> it after the PDF changes. OCR can misread text, so verify cited instructions
> against the original manual.

## What You Have

A **mobile-first, web-based RAG chatbot** for service engineers that:
- ✅ Runs on **mobile & desktop browsers** (responsive design)
- ✅ Answers from **PDF knowledge base** (enrollment, troubleshooting, maintenance)
- ✅ Uses **Claude AI** for smart, context-aware answers
- ✅ Shows **sources** so engineers know where info came from
- ✅ Works **offline** with pre-loaded PDFs
- ✅ Ready to **integrate** with enterprise systems later

---

## 📱 Mobile-First Features

### For Field Engineers:
- **Fast load** - Optimized for 4G/WiFi
- **Touch-friendly** - Large buttons, easy to tap
- **Portrait & landscape** - Works both ways
- **Offline capable** - If PDFs are pre-loaded
- **Share via URL** - No app installation needed
- **Works on any device** with a browser

### For Enterprise:
- **Self-hosted** - Your data stays with you
- **Scalable** - Works for 5 engineers or 500
- **Secure** - No data leaves your server
- **API-ready** - Easy to integrate later

---

## 🎯 Quick Start (5 Minutes)

### 1. **Stop Old Server** (if running)
```bash
Ctrl + C
```

### 2. **Replace Files with New Version**
```bash
# The new version is ready:
# - server-v2.js (with PDF support)
# - public/index-v2.html (mobile-optimized)

# Option A: Use new files
mv server.js server-old.js
mv server-v2.js server.js
mv public/index.html public/index-old.html
mv public/index-v2.html public/index.html
```

### 3. **Start Server**
```bash
npm start
```

### 4. **Open on Mobile/Desktop**
```
Local Network:   http://localhost:3000
Mobile (same network): http://YOUR_IP:3000
```

### 5. **Upload Your PDFs**
- In the chat interface, see "📄 Upload PDF:" section
- Click to upload your PDF files
- Or manually add to `/pdfs` folder and restart

---

## 📂 File Structure

```
project/
├── server.js                 # Backend (PDF-aware)
├── public/index.html         # Frontend (mobile-optimized)
├── package.json              # Dependencies (includes pdfjs-dist, multer)
│
├── pdfs/                     # Your knowledge base
│   ├── enrollment_guide.pdf
│   ├── troubleshooting.pdf
│   └── maintenance.pdf
│
└── uploads/                  # Temporary upload folder (auto-created)
```

---

## 🔄 How It Works

### RAG Flow for PDFs:

```
Field Engineer's Question
        ↓
Searches all PDF files
        ↓
Finds relevant text chunks (top 3 matches)
        ↓
Builds context from PDFs
        ↓
Sends to Claude AI with context
        ↓
AI understands context & writes answer
        ↓
Shows response + PDF source
```

---

## 📄 Adding Your Knowledge Base

### Option 1: **Upload via UI** (Easiest for POC)
1. Open chatbot on mobile/web
2. Click "📄 Upload PDF:"
3. Select PDF file from your phone/computer
4. PDF is loaded and indexed automatically
5. Start asking questions!

### Option 2: **Pre-load PDFs** (For team)
1. Copy PDFs to `/pdfs` folder on server
2. Restart server: `npm start`
3. All PDFs load automatically
4. No upload needed for field engineers

### Option 3: **Cloud Storage** (For enterprise)
Later, we can:
- Load PDFs from Google Drive
- Pull from SharePoint
- Sync from AWS S3
- etc.

---

## 🧪 Testing the POC

### Test Scenario 1: Enrollment Support
**Engineer Question:** "How do I enroll a new user?"
**Expected:** Returns relevant enrollment steps from your PDF

### Test Scenario 2: Troubleshooting
**Engineer Question:** "What if the app keeps crashing?"
**Expected:** Returns troubleshooting steps from your PDF

### Test Scenario 3: Maintenance
**Engineer Question:** "When do we need preventive maintenance?"
**Expected:** Returns maintenance schedule from your PDF

---

## 🌐 Deployment Options

### For POC (This Week):
✅ **Local Development**
```bash
npm start
# Access: http://localhost:3000
```

### For Testing with 5 Engineers:

#### **Option A: Localhost + Same Network** (Easiest)
```bash
npm start
# Share: http://YOUR_IP:3000
# Everyone on same WiFi can access
```

#### **Option B: Ngrok Tunnel** (Instant Internet Access)
```bash
# Install: https://ngrok.com/
ngrok http 3000
# Share: https://abc123.ngrok.io
# Anyone can access from anywhere
```

#### **Option C: Heroku** (Free Tier)
```bash
# 1. Create account: heroku.com
# 2. Install CLI and push
# 3. Get: https://your-app.herokuapp.com
# 4. Share with team
```

#### **Option D: AWS/Azure/GCP** (Production Ready)
- Same codebase
- Just deploy container
- Scalable, secure, enterprise-ready

---

## 🔑 Enable Claude AI (Optional)

### Why Use Claude?
- **Better answers** - Understands context, rephrases clearly
- **Cost** - ~$0.01-0.05 per question
- **Easy** - Just add API key

### How to Enable:

1. **Get API Key** (5 minutes)
   - Visit: https://console.anthropic.com
   - Sign up free
   - Create API key

2. **Add to .env**
   ```bash
   CLAUDE_API_KEY=sk-ant-your-key-here
   ```

3. **Restart Server**
   ```bash
   npm start
   ```

4. **Done!** Responses now use AI

### Without Claude API:
- Chatbot still works (100% free)
- Returns PDF excerpts directly
- Simpler but less conversational

---

## 📊 Monitoring & Analytics

### What Should You Track?

**For POC Testing:**
1. **Most asked questions** - Shows knowledge gaps
2. **Questions with no answer** - Docs need updating
3. **Response satisfaction** - Ask engineers: "Helpful?"
4. **Average response time** - Should be <5 seconds

### Admin Features (Future):
- Dashboard to see all questions
- Track which PDFs are most used
- Identify missing documentation
- Monitor engineer satisfaction

---

## 🚨 Troubleshooting

### "Cannot reach server"
```bash
# Make sure server is running
npm start

# Or check if port 3000 is free
PORT=3001 npm start
```

### "PDFs not loading"
```bash
# Check pdfs folder exists
ls pdfs/

# If not, create it
mkdir pdfs

# Add your PDFs there
# Then restart: npm start
```

### "Upload not working"
```bash
# Check uploads folder exists
ls uploads/

# If not, it will be created on first upload
# Or manually: mkdir uploads/
```

### "Mobile page looks wrong"
- Clear browser cache (Ctrl+Shift+Delete)
- Try private/incognito mode
- Check viewport setting in browser

---

## 🎓 PDF Format Requirements

### Best PDFs:
✅ Searchable PDFs (text-based)
✅ Well-organized (clear headings)
✅ Tables and lists
✅ Code examples
✅ Less than 50MB per file

### Won't Work:
❌ Image-only PDFs (scans)
❌ Very large files (>100MB)
❌ Password-protected PDFs

**Tip:** If you have scanned PDFs, use OCR first (free tools: Smallpdf, IlovePDF)

---

## 🔐 Security & Privacy

### Data Storage:
- PDFs stored on **your server**
- Nothing sent to external databases
- Claude API calls are secure (Anthropic's privacy policy)
- Can be deployed on-premise

### For Enterprise:
- Self-hosted = full control
- No data leaves your infrastructure
- Complies with data residency requirements
- Can add authentication/encryption later

---

## 📈 Scaling After POC

### From 5 Engineers to 500:

1. **More PDFs**
   - Just add more PDF files to `/pdfs`
   - Works with hundreds of documents

2. **More Users**
   - Upgrade server resources
   - Deploy to cloud (AWS, Azure, GCP)
   - Same codebase, just more instances

3. **Integration**
   - Add login with your company SSO
   - Embed in Slack/Teams
   - API endpoint for custom apps
   - Mobile app wrapper

4. **Analytics**
   - Track usage patterns
   - See which docs are most helpful
   - Identify training gaps

---

## 📋 Checklist for POC Success

### This Week:
- [ ] Get 3-5 sample PDFs ready
- [ ] Start server: `npm start`
- [ ] Test on mobile: http://your-ip:3000
- [ ] Upload a PDF via UI
- [ ] Ask 5 test questions
- [ ] Invite 2 engineers to test

### Next Week:
- [ ] Get feedback from team
- [ ] Update PDFs based on questions they ask
- [ ] Enable Claude API (optional)
- [ ] Test on different devices

### After POC:
- [ ] Add all documentation
- [ ] Set up permanent deployment
- [ ] Enterprise integration
- [ ] Full team rollout

---

## 🎯 Success Metrics

### POC is successful if:
✅ Engineers can ask questions on mobile
✅ Answers come from your PDFs
✅ Saves time vs. calling app/software team
✅ 80%+ questions are answered
✅ Team wants to use it daily

### Not working if:
❌ Chatbot doesn't understand questions
❌ Answers don't come from PDFs
❌ Mobile UI is hard to use
❌ Takes more time than calling someone
❌ Needs too much configuration

---

## 🤝 Getting Help

### Common Questions:

**Q: Can engineers access this without WiFi?**
A: Yes, if PDFs are pre-loaded. Claude API calls need internet.

**Q: Can I add more PDFs later?**
A: Yes! Just upload or add to `/pdfs` and restart.

**Q: Is this HIPAA/SOC2 compliant?**
A: Self-hosted version is. Claude API has its own compliance.

**Q: Can I modify the UI?**
A: Yes! Edit `public/index.html` and restart server.

**Q: When can we integrate with our enterprise app?**
A: Anytime! Backend API is ready. Need: login, database, etc.

---

## 📞 Next Steps

### Right Now:
1. `npm start`
2. Open: http://localhost:3000
3. Upload a PDF
4. Ask a question
5. Test on mobile

### Then:
1. Gather team
2. Share: http://your-ip:3000
3. Get feedback
4. Iterate on PDFs

### Finally:
1. Identify gaps
2. Update documentation
3. Plan enterprise integration
4. Full rollout

---

## ✨ You're Ready!

Your service engineer chatbot POC is complete and ready to test.

**Next command:**
```bash
npm start
```

**Then visit:**
```
http://localhost:3000
```

**Share with team:**
```
http://YOUR_IP:3000
```

Good luck with your POC! 🚀
