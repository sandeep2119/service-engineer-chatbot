# Service Engineer Chatbot - Setup Instructions

## Stop the Old Server

```bash
Ctrl + C  (in the terminal where npm is running)
```

## Replace the Files

The enhanced version has been created with these new files:
- `server-v2.js` - Backend with PDF support
- `public/index-v2.html` - Mobile-optimized frontend

### Quick Switch (easiest):

```powershell
# Windows PowerShell - Run from project folder
cd "c:\Users\creddy\.copilot\chats\67d8e69c-298f-4556-b59e-eb8a448880ef"

# Backup old files (optional)
mv server.js server-old.js
mv public/index.html public/index-old.html

# Use new files
mv server-v2.js server.js
mv public/index-v2.html public/index.html
```

## Start New Server

```bash
npm start
```

You should see:
```
🤖 Service Engineer Chatbot running on http://localhost:3000
📚 Documentation loaded: 0 PDF files
🔑 Claude API: Configured / Not configured
📱 Mobile/Web Access: http://localhost:3000
```

## Access the Chatbot

**On local machine:**
```
http://localhost:3000
```

**On mobile (same network):**
```
http://YOUR_IP:3000
```

Find your IP:
- Windows: Run `ipconfig` → look for "IPv4 Address"
- Mac/Linux: Run `hostname -I`

## Add Your PDFs

### Method 1: Upload via UI (Easiest for Testing)
1. Go to http://localhost:3000
2. See "📄 Upload PDF:" at the bottom
3. Click to select PDF file
4. PDF loads automatically
5. Start asking questions!

### Method 2: Pre-load on Server
1. Copy your PDF files to `/pdfs` folder
2. Restart server: Ctrl+C then `npm start`
3. PDFs load automatically
4. No need for engineers to upload

## Test It

### Test on Desktop:
1. Open: http://localhost:3000
2. Ask: "What is enrollment?"
3. Upload a PDF first if needed
4. See answers from your PDFs

### Test on Mobile:
1. Find your computer's IP (see above)
2. On phone, open: http://YOUR_IP:3000
3. Upload PDF or ask questions
4. Test that UI is mobile-friendly

## Enable Claude AI (Optional)

If you want smarter AI-powered responses:

1. Get API key: https://console.anthropic.com
2. Create `.env` file in project root:
   ```
   CLAUDE_API_KEY=sk-ant-your-key-here
   PORT=3000
   ```
3. Restart server: `npm start`
4. Done! Now responses use Claude AI

## Sharing with Your 5-Person Team

### Method 1: Same Network (Easiest)
```
Share this URL: http://YOUR_IP:3000
```
Everyone on same WiFi can access.

### Method 2: Different Networks (Anywhere)
Use Ngrok for instant internet access:
```bash
# Install from: https://ngrok.com/

# Start tunnel
ngrok http 3000

# Share the generated URL (e.g., https://abc123.ngrok.io)
```

### Method 3: Cloud Deployment (Future)
Deploy to Heroku, AWS, Azure, etc. - same code!

## Folder Structure

```
/pdfs                 ← Your PDF files go here
├── enrollment.pdf
├── troubleshooting.pdf
└── maintenance.pdf

/uploads              ← Temp files (auto-created)

/public
└── index.html        ← Chat UI (mobile-optimized)

server.js             ← Backend (PDF-aware)
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot connect" | Make sure `npm start` is running |
| "PDFs not loading" | Add PDFs to `/pdfs` folder and restart |
| "Mobile looks broken" | Clear browser cache, try private mode |
| "Upload not working" | Make sure `/uploads` folder exists or restart |

## What's Different from v1?

| Feature | v1 | v2 |
|---------|----|----|
| Input Type | Markdown files | PDF files |
| Mobile Optimized | Yes | **Better** |
| PDF Upload | ❌ | ✅ |
| PDF Search | ❌ | ✅ |
| Enterprise Ready | Yes | **More ready** |

## Next Steps

1. **Download your PDFs** related to:
   - Enrollment processes
   - Troubleshooting steps
   - Maintenance procedures

2. **Add to `/pdfs` folder** or upload via UI

3. **Test with 5 engineers** using: http://YOUR_IP:3000

4. **Gather feedback** on:
   - Is information accurate?
   - Are responses helpful?
   - What's missing?
   - Any improvements needed?

5. **Plan enterprise integration** after POC succeeds

## Success Checklist

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Can upload a PDF
- [ ] Can ask questions
- [ ] Mobile version works
- [ ] Team can access via IP
- [ ] Responses match PDFs
- [ ] Claude AI enabled (optional)

You're ready to roll! 🚀
