// server.js - Backend server for Research Paper Editor
// This handles API calls securely with your API key

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Load API key from environment variables - NEVER hardcode API keys
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

if (!ANTHROPIC_API_KEY) {
  console.error('ERROR: ANTHROPIC_API_KEY environment variable is not set.');
  console.error('Please create a .env file with your API key or set the environment variable.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve your HTML file

// Research endpoint
// Research API endpoint - secure proxy for paper search
app.post('/api/research', async (req, res) => {
    try {
        const { query, type } = req.body;

        if (!query) {
            return res.status(400).json({ error: 'Query is required' });
        }

        console.log(`Searching for ${type}: ${query}`);

        const promptText = `Search for recent academic papers about "${query}". 

Focus on finding 3-5 REAL published papers from:
- Google Scholar
- ResearchGate  
- PubMed
- Academic journals
- Conference proceedings

For each paper found, extract and provide:
1. Exact paper title
2. All authors (in "LastName, FirstInitial." format)
3. Publication year
4. Journal or conference name
5. A 2-3 sentence summary of the key findings
6. DOI or URL (if available)
7. Volume, issue, and page numbers (if available)

IMPORTANT: Only include papers that actually exist. Verify the information is real.

Return ONLY a JSON array in this exact format:
[
  {
    "title": "Exact paper title",
    "authors": "Author1, A., Author2, B., & Author3, C.",
    "year": "2024",
    "journal": "Journal Name",
    "summary": "Brief summary of findings and methodology",
    "doi": "https://doi.org/10.xxxx/xxxxx",
    "volume": "45",
    "issue": "3",
    "pages": "123-145"
  }
]

Only return the JSON array, nothing else.`;

        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=' + ANTHROPIC_API_KEY, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                text: promptText
                            }
                        ]
                    }
                ],
                generationConfig: {
                    maxOutputTokens: 4000,
                    temperature: 0.7
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error:', errorText);
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();

        let responseText = '';
        if (data.candidates && Array.isArray(data.candidates) && data.candidates.length > 0) {
            const candidate = data.candidates[0];
            if (candidate.content && candidate.content.parts && Array.isArray(candidate.content.parts)) {
                responseText = candidate.content.parts
                    .map(part => part.text)
                    .join('\n');
            }
        }

        if (!responseText) {
            throw new Error('Empty response from API');
        }

        let papers = [];
        try {
            const cleanText = responseText.replace(/```json\n?|\n?```/g, '').trim();
            papers = JSON.parse(cleanText);
        } catch (e) {
            console.error('Failed to parse JSON response:', e);
            throw new Error('Unable to parse research results. Please try again.');
        }

        if (!Array.isArray(papers) || papers.length === 0) {
            throw new Error('No papers found in search results');
        }

        res.json({ success: true, papers });

    } catch (error) {
        console.error('Research API error:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message || 'An error occurred while searching for papers'
        });
    }
});

app.listen(PORT, () => {
  console.log(`✅ Research proxy server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: POST http://localhost:${PORT}/api/search`);
  console.log(`🔐 Using Anthropic API for research paper search`);
});