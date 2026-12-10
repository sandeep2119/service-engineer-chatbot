import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import axios from 'axios';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

// Store documentation in memory
let documentationStore = [];

// Initialize documentation from docs folder
function loadDocumentation() {
  const docsDir = path.join(__dirname, 'docs');
  if (fs.existsSync(docsDir)) {
    const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
    console.log(`Found ${files.length} documentation files`);
    files.forEach(file => {
      const content = fs.readFileSync(path.join(docsDir, file), 'utf-8');
      documentationStore.push({
        filename: file,
        content: content,
        chunks: chunkDocument(content, 500) // Split into 500 char chunks
      });
    });
  } else {
    console.log('No docs folder found. Create /docs folder and add .md files');
  }
}

// Split document into chunks for better retrieval
function chunkDocument(content, chunkSize = 500) {
  const chunks = [];
  for (let i = 0; i < content.length; i += chunkSize) {
    chunks.push(content.substring(i, i + chunkSize));
  }
  return chunks;
}

// Simple relevance search
function searchDocumentation(query) {
  const results = [];
  const queryLower = query.toLowerCase();
  const keywords = queryLower.split(/\s+/).filter(w => w.length > 2);

  documentationStore.forEach(doc => {
    doc.chunks.forEach(chunk => {
      const chunkLower = chunk.toLowerCase();
      let relevanceScore = 0;
      
      keywords.forEach(keyword => {
        const occurrences = (chunkLower.match(new RegExp(keyword, 'g')) || []).length;
        relevanceScore += occurrences;
      });

      if (relevanceScore > 0) {
        results.push({
          content: chunk,
          source: doc.filename,
          score: relevanceScore
        });
      }
    });
  });

  return results.sort((a, b) => b.score - a.score).slice(0, 3);
}

// Format context from retrieved documents
function formatContext(searchResults) {
  if (searchResults.length === 0) {
    return 'No relevant documentation found.';
  }

  let context = 'Based on the following documentation:\n\n';
  searchResults.forEach((result, idx) => {
    context += `[Source: ${result.source}]\n${result.content}\n\n`;
  });
  return context;
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Search documentation
    const searchResults = searchDocumentation(message);
    const context = formatContext(searchResults);

    // Check for Claude API key
    const apiKey = process.env.CLAUDE_API_KEY;
    if (!apiKey) {
      // Fallback: return context-based response without AI
      return res.json({
        response: context,
        source: 'docs-only',
        searchResults: searchResults.map(r => ({ source: r.source, snippet: r.content.substring(0, 100) }))
      });
    }

    // Call Claude API
    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: `You are a helpful service engineer assistant. Answer questions using the provided documentation. 
If the documentation doesn't contain relevant information, say so clearly.
Keep responses concise and professional.`,
      messages: [
        {
          role: 'user',
          content: `${context}\n\nUser Question: ${message}`
        }
      ]
    }, {
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      }
    });

    const responseText = response.data.content[0].text;

    res.json({
      response: responseText,
      source: 'claude-rag',
      searchResults: searchResults.map(r => ({ source: r.source, snippet: r.content.substring(0, 100) }))
    });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to process request',
      message: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    docsLoaded: documentationStore.length,
    hasApiKey: !!process.env.CLAUDE_API_KEY
  });
});

// Load docs on startup
loadDocumentation();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🤖 RAG Chatbot Server running on http://localhost:${PORT}`);
  console.log(`📚 Documentation loaded: ${documentationStore.length} files`);
  console.log(`🔑 Claude API: ${process.env.CLAUDE_API_KEY ? 'Configured' : 'Not configured (docs-only mode)'}`);
});
