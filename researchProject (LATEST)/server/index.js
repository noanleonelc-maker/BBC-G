/**
 * Research Project - Backend API Server
 * 
 * This Express server provides secure API endpoints for the research project,
 * including research paper search using the Anthropic API.
 * 
 * Environment Variables:
 *   - ANTHROPIC_API_KEY: Required. API key for Anthropic
 *   - PORT: Optional. Server port (default: 3000)
 */

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const path = require('path');

// Serve static files (HTML/CSS/JS) from the project root
// This allows proper Content-Type headers for HTML files
app.use(express.static(path.join(__dirname, '..')));

// Enable CORS for frontend requests
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Health check endpoint - serve research paper editor as default
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'research-paper-editor.html'));
});

// Validate API key configuration
if (!ANTHROPIC_API_KEY) {
  console.error('ERROR: ANTHROPIC_API_KEY environment variable is not set.');
  console.error('Please configure your .env file with a valid API key.');
  process.exit(1);
}

/**
 * POST /api/search - Search for academic research papers
 * 
 * Request body:
 *   {
 *     "query": "search query string"
 *   }
 * 
 * Response:
 *   {
 *     "papers": [
 *       {
 *         "title": "Paper title",
 *         "authors": "Author names",
 *         "year": "2024",
 *         "journal": "Journal name",
 *         "summary": "Brief summary",
 *         "doi": "DOI URL"
 *       }
 *     ]
 *   }
 */app.post('/api/search', async (req, res) => {
  const { query } = req.body || {};
  if (!query) return res.status(400).json({ error: 'Missing query parameter' });

  if (!ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'Server not configured with ANTHROPIC_API_KEY' });
  }

  try {
    const prompt = `Search for 3 recent academic research papers or scholarly articles about "${query}". For each paper found, provide: 1. The exact title 2. Author names (in APA format: Last, F. M.) 3. Year of publication 4. Journal/publication name 5. A brief 2-3 sentence summary of the key findings 6. DOI or URL if available. Format your response as a JSON array with exactly 3 research papers.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Anthropic API error:', response.status, text);
      return res.status(502).json({ error: `Anthropic API error: ${response.status}` });
    }

    const data = await response.json();

    // Extract text content blocks if present
    let responseText = '';
    if (Array.isArray(data.content)) {
      for (const block of data.content) if (block.type === 'text') responseText += block.text;
    } else if (typeof data.response === 'string') {
      responseText = data.response;
    } else {
      responseText = JSON.stringify(data);
    }

    // Try to parse JSON from the model response
    let papers = [];
    try {
      const cleaned = responseText.replace(/```json\n?|\n?```/g, '').trim();
      papers = JSON.parse(cleaned);
    } catch (err) {
      console.error('Failed to parse model response:', err);
      // Return raw response so frontend can decide what to do
      return res.status(200).json({ raw: responseText });
    }

    return res.status(200).json({ papers });
  } catch (err) {
    console.error('Search API error:', err);
    return res.status(500).json({ 
      error: err.message || 'An error occurred while searching for papers' 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'An internal server error occurred' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Research proxy server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoint: POST http://localhost:${PORT}/api/search`);
  console.log(`🔐 Using Anthropic API for research paper search`);
});