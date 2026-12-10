# 🧪 Testing Guide - RAG Chatbot

## Verification Checklist ✅

Your chatbot is now fully built and running! Use this checklist to verify everything works.

---

## 1️⃣ Server Status

### ✅ Verify Server is Running
```bash
curl http://localhost:3000/api/health
```

**Expected Response**:
```json
{
  "status": "ok",
  "docsLoaded": 1,
  "hasApiKey": false
}
```

### ✅ Check Server Output
In your terminal where you ran `npm start`, you should see:
```
🤖 RAG Chatbot Server running on http://localhost:3000
📚 Documentation loaded: 1 files
🔑 Claude API: Not configured (docs-only mode)
```

---

## 2️⃣ Frontend Interface

### ✅ Access Chat Interface
- Open browser: `http://localhost:3000`
- You should see a modern chat interface with:
  - Purple gradient header with title
  - Large chat area with welcome message
  - Input field at the bottom with "Send" button
  - Status bar showing docs loaded

### ✅ Check UI Elements
- [ ] Header displays "Service Engineer Assistant"
- [ ] Chat area shows welcome message
- [ ] Input field is focused and ready
- [ ] Send button is visible
- [ ] Mobile responsiveness works (try resizing browser)

---

## 3️⃣ Chat Functionality

### ✅ Test Basic Chat

**Try These Questions**:

1. **Service Troubleshooting** (should find results)
   ```
   What should I do if the service is not responding?
   ```
   
2. **Configuration** (should find results)
   ```
   Where are the configuration files located?
   ```

3. **Maintenance** (should find results)
   ```
   What is the backup procedure?
   ```

4. **Random Question** (documentation answer)
   ```
   Tell me about environment variables
   ```

### ✅ Expected Behavior
- Message appears in chat on the right (user)
- Loading animation shows "Thinking..."
- Response appears on the left (assistant)
- Source documentation is shown below response
- Multiple documents may be referenced

---

## 4️⃣ Document Loading

### ✅ Verify Documentation Loaded

**Check in Server Output**:
```
Found 1 documentation files
```

### ✅ Add a Test Document

1. Create new file: `docs/test.md`
   ```markdown
   # Test Documentation
   
   This is a test file to verify document loading.
   
   ## Topic 1
   Test content here...
   ```

2. Restart server: Stop with Ctrl+C, then `npm start`

3. Check server output:
   ```
   Found 2 documentation files
   ```

4. Test chat: "What is test documentation about?"

---

## 5️⃣ API Endpoints

### ✅ Test Health Endpoint
```bash
# Windows
Invoke-WebRequest -Uri http://localhost:3000/api/health -UseBasicParsing

# Mac/Linux
curl http://localhost:3000/api/health
```

### ✅ Test Chat Endpoint
```bash
# Windows PowerShell
$body = @{message = "What is this service?"} | ConvertTo-Json
Invoke-WebRequest -Uri http://localhost:3000/api/chat `
  -Method POST `
  -Body $body `
  -ContentType "application/json" `
  -UseBasicParsing

# Mac/Linux
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is this service?"}'
```

### ✅ Expected Response Format
```json
{
  "response": "Based on the following documentation...",
  "source": "docs-only",
  "searchResults": [
    {
      "source": "sample.md",
      "snippet": "# Getting Started with Our Service..."
    }
  ]
}
```

---

## 6️⃣ User Experience

### ✅ Chat Experience
- [ ] Messages appear instantly
- [ ] User messages align right
- [ ] Bot messages align left
- [ ] Loading animation is smooth
- [ ] Responses display completely
- [ ] Can scroll up to see chat history

### ✅ Input Experience
- [ ] Can type in input field
- [ ] Send button works (click or Enter key)
- [ ] Input clears after sending
- [ ] Send button disabled while loading
- [ ] Can't send empty messages

### ✅ Error Handling
- [ ] Server error shows error message
- [ ] Connection error displays helpful message
- [ ] No crashes or console errors

---

## 7️⃣ Performance

### ✅ Response Time
- First response: ~200-500ms (docs-only mode)
- Subsequent responses: Similar speed
- No lag or freezing

### ✅ Browser Performance
- UI is responsive
- Smooth animations
- No excessive CPU usage
- Mobile performance is acceptable

---

## 8️⃣ Documentation Format

### ✅ Markdown Parsing
Test that the chatbot correctly handles:
- [ ] Headings (# ## ###)
- [ ] Bold text (**bold**)
- [ ] Code blocks (```code```)
- [ ] Lists (- items)
- [ ] Links ([text](url))

### ✅ Sample Questions for Format Testing
```
How do I monitor CPU usage?    (should return code blocks)
What are environment variables? (should return lists)
Where is the backup script?    (should return paths/links)
```

---

## 9️⃣ Optional: Claude API Testing

### ✅ Enable Claude API
1. Get API key from https://console.anthropic.com
2. Create `.env` file:
   ```
   CLAUDE_API_KEY=sk-ant-...
   ```
3. Restart server: `npm start`
4. Check status shows "Claude API ready"

### ✅ Test AI Responses
- Responses should be more conversational
- Less like raw documentation
- Better rephrasing and explanation
- More helpful tone

### ✅ Check API Usage
- Each request uses your API quota
- Monitor at console.anthropic.com
- Responses should be faster than docs-only

---

## 🔟 Cross-Device Testing

### ✅ Desktop Browser
- [ ] Chrome/Edge/Firefox
- [ ] Works at http://localhost:3000

### ✅ Mobile Device (Optional)
1. Find your computer's IP:
   - Windows: `ipconfig` → IPv4 Address
   - Mac/Linux: `hostname -I`

2. On mobile, visit: `http://YOUR_IP:3000`

3. Test:
   - [ ] Interface displays correctly
   - [ ] Can type and send messages
   - [ ] Mobile keyboard works
   - [ ] Responsive layout adjusts
   - [ ] Touch interactions work

### ✅ Tablet Testing
- [ ] Landscape mode
- [ ] Portrait mode
- [ ] Input field visible

---

## 🧪 Test Scenarios

### Scenario 1: Basic Question
```
User: "What should I do if the service crashes?"
Expected: Response with troubleshooting steps
```

### Scenario 2: Configuration Question
```
User: "How do I set environment variables?"
Expected: Response about configuration options
```

### Scenario 3: Maintenance Question
```
User: "What's the backup procedure?"
Expected: Response with backup steps
```

### Scenario 4: Vague Question
```
User: "help"
Expected: Response with general guidance or no match
```

### Scenario 5: Multiple Queries
```
User: Ask 5 questions in sequence
Expected: Each gets response, chat history preserved
```

---

## 🐛 Common Test Issues

| Issue | Solution |
|-------|----------|
| "Server not running" | Make sure `npm start` is running |
| Blank page | Try refreshing (F5) or hard refresh (Ctrl+Shift+R) |
| No docs found | Verify .md files in docs/ folder |
| Slow responses | Check network, try restarting server |
| Mobile not connecting | Check if on same WiFi, use correct IP |

---

## ✅ All Tests Passed?

If you've verified all items above, your chatbot is working perfectly!

### Next Steps:
1. ✅ Add your real documentation to `/docs`
2. ✅ Test with your team's common questions
3. ✅ (Optional) Enable Claude API for AI responses
4. ✅ Share the URL with your team
5. ✅ Monitor usage and improve docs

---

## 📊 Test Results Template

```markdown
# Test Results - [DATE]

## Server Status
- [ ] Health endpoint responds
- [ ] Docs loaded: ___
- [ ] API key: [ ] Yes [ ] No

## Frontend
- [ ] UI displays correctly
- [ ] Input field works
- [ ] Send button functions

## Chat
- [ ] Can send messages
- [ ] Receives responses
- [ ] Shows sources
- [ ] Handles errors

## Performance
- [ ] Fast responses
- [ ] Smooth animations
- [ ] Mobile responsive

## Notes:
[Add any observations or issues]
```

---

**Once you've completed all tests, your chatbot is ready for production use!** 🚀
