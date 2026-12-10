# 🤖 RAG Chatbot - Service Engineer Assistant

A modern web-based Retrieval-Augmented Generation (RAG) chatbot that serves as a Service Engineer Assistant. It retrieves answers from your Markdown documentation and enhances them with AI-powered responses using Claude API.

## ✨ Features

- 💬 **Modern Chat Interface** - Clean, ChatGPT-like UI with real-time messaging
- 📚 **Document Retrieval** - Searches through your Markdown documentation files
- 🧠 **AI-Powered Responses** - Integrates with Claude API for intelligent answers
- 🔄 **RAG Implementation** - Retrieval-Augmented Generation for accurate context-based responses
- 📱 **Responsive Design** - Works on desktop and mobile devices
- ⚡ **Fast & Lightweight** - Minimal dependencies, quick startup
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ (recommended Node 18+)
- npm or yarn

### Installation

1. **Clone or download this chatbot** to your local machine

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create your `.env` file** (optional, for Claude API)
   ```bash
   cp .env.example .env
   ```

4. **Add your documentation**
   - Create Markdown files (`.md`) in the `/docs` folder
   - The chatbot will automatically load all `.md` files from this directory
   - Example files are already provided

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open in your browser**
   ```
   http://localhost:3000
   ```

## 📖 Usage

### Adding Documentation

1. Create `.md` files in the `docs/` folder
2. Use standard Markdown format:

```markdown
# Topic Name

## Subtopic
Your content here...

### Common Issues
Troubleshooting guide...
```

3. Restart the server - it will automatically load new files

### Example Queries

- "What should I do if the service is not responding?"
- "How do I configure environment variables?"
- "Where are the log files located?"
- "What is the backup procedure?"

## 🔑 Claude API Integration (Optional)

For AI-powered responses:

1. **Get Claude API Key**
   - Sign up at: https://console.anthropic.com
   - Create an API key in your account settings

2. **Configure the key**
   - Create `.env` file (copy from `.env.example`)
   - Add your API key: `CLAUDE_API_KEY=sk-ant-...`

3. **Without Claude API**
   - The chatbot still works in "docs-only mode"
   - Uses simple keyword matching to find relevant documentation
   - No AI enhancement, but no cost and no API calls

## 📁 Project Structure

```
.
├── server.js              # Express.js backend server
├── package.json           # Dependencies
├── .env.example          # Environment variables template
├── docs/                 # Your Markdown documentation
│   └── sample.md         # Example documentation file
└── public/               # Frontend
    └── index.html        # Chat interface
```

## 🛠️ Configuration

### Environment Variables (.env)

```env
# Claude API Key (leave blank for docs-only mode)
CLAUDE_API_KEY=sk-ant-...

# Server port
PORT=3000
```

### Documentation Settings

Edit `server.js` to adjust:
- **Chunk size**: Change `500` in `chunkDocument()` for larger/smaller text chunks
- **Search results**: Modify `.slice(0, 3)` to return more/fewer results
- **System prompt**: Update the system message in the Claude API call

## 🎯 How It Works

### RAG (Retrieval-Augmented Generation) Flow

1. **User asks a question** → Sent to the backend
2. **Search documentation** → Find relevant chunks using keyword matching
3. **Build context** → Combine top matching chunks
4. **Generate response** → Send to Claude API with context
5. **Return answer** → Display in the chat interface

### Without Claude API

The chatbot still works with a simpler flow:
1. Search for keywords in documentation
2. Return the most relevant text chunks directly
3. Display as responses

## 🌐 Deployment

### Local Development
```bash
npm start
```

### Production Deployment

#### Using Node.js directly
```bash
NODE_ENV=production npm start
```

#### Using PM2
```bash
npm install -g pm2
pm2 start server.js --name "rag-chatbot"
pm2 save
```

#### Docker (Optional)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t rag-chatbot .
docker run -p 3000:3000 -v $(pwd)/docs:/app/docs --env-file .env rag-chatbot
```

## 🔍 Search Algorithm

The chatbot uses a simple but effective relevance scoring system:

1. **Splits documents** into chunks (default 500 characters)
2. **Extracts keywords** from user query (words > 2 characters)
3. **Scores chunks** based on keyword occurrence
4. **Returns top 3** most relevant chunks with highest scores

**Improvement Ideas:**
- Implement TF-IDF for better relevance scoring
- Use semantic search with embeddings
- Add fuzzy matching for typos

## 🐛 Troubleshooting

### "Server not running" message in browser
- Ensure the server is started: `npm start`
- Check if port 3000 is available
- Try a different port: `PORT=3001 npm start`

### No documentation found
- Verify `.md` files are in the `/docs` folder
- Check file names end with `.md`
- Restart the server after adding new files
- Check server logs for confirmation: "Found X documentation files"

### Claude API errors
- Verify your API key is correct
- Check API key has not expired
- Ensure you have API credits available
- Check network connection

### CORS errors
- The server includes CORS configuration
- If using a custom domain, update CORS settings in `server.js`

## 📊 Performance Tips

1. **Optimize documentation**
   - Keep documentation clear and concise
   - Use consistent formatting
   - Avoid very large files

2. **Chunk size tuning**
   - Smaller chunks (300-400): More specific results, may miss context
   - Larger chunks (600-800): More context, may include irrelevant info
   - Default (500): Good balance

3. **Cache responses** (Advanced)
   - Add caching layer for frequent queries
   - Implement Redis for production use

## 🤝 Contributing

Ideas for improvements:
- Add chat history persistence
- Implement conversation memory
- Add citation links to source documents
- Support for more document formats (PDF, HTML)
- Multi-language support
- Advanced analytics and usage tracking

## 📄 License

MIT License - Use freely for your projects

## 💡 Tips

- Start with a few well-structured documentation files
- Test queries that your team commonly asks
- Iterate on documentation clarity based on chatbot responses
- Monitor conversations to improve documentation gaps

## 🚨 Important Notes

- This chatbot searches existing documentation only
- Responses quality depends on documentation quality
- For sensitive operations, always verify with actual documentation
- Claude API calls may incur costs depending on usage

---

**Ready to get started?** Run `npm install && npm start` and visit `http://localhost:3000`!
