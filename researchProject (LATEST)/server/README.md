# Research Project Server

Backend Express.js server for the Research Project application.

## Overview

This Node.js/Express proxy forwards research queries to the Anthropic API securely, preventing API key exposure in the browser and handling CORS issues.

## Quick Start

1. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env and add your ANTHROPIC_API_KEY
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the server**
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

Server will listen on port 3000 (configurable via PORT env var).

## API Endpoints

### POST /api/search

Search for academic research papers.

**Request:**
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query":"machine learning"}'
```

**Response (Success):**
```json
{
  "papers": [
    {
      "title": "Paper Title",
      "authors": "Author, A., et al.",
      "year": "2024",
      "journal": "Journal Name",
      "summary": "Paper summary",
      "doi": "https://doi.org/..."
    }
  ]
}
```

**Response (Raw Text):**
```json
{
  "raw": "Unstructured text response from model"
}
```

**Error Response:**
```json
{
  "error": "Error message description"
}
```

## Security

- ✅ API keys never exposed to frontend
- ✅ Environment variables for sensitive data
- ✅ CORS enabled for development
- ✅ Input validation on requests
- ✅ Error handling without sensitive details

## Testing

### 1. Curl Command
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query":"artificial intelligence"}'
```

Expected: HTTP 200 with `{"papers": [...]}` or `{"raw": "..."}`

### 2. Browser Test
- Start server: `npm start`
- Open `research-paper-editor.html` in browser
- Highlight text → right-click → "Find Research & Literature"
- Confirm results appear or fallback links show

### 3. Common Issues

**Error: "Server not configured with ANTHROPIC_API_KEY"**
- Solution: Ensure `.env` file exists with valid API key
- Restart the server after changing `.env`

**CORS Error**
- The server runs with `cors()` enabled for development
- In production, configure specific origins

**API Key Invalid**
- Verify key is correct in `.env`
- Check API key has proper permissions

## Project Structure

```
server/
├── index.js              # Main server & API routes
├── server.js             # Alternative configuration
├── package.json          # Dependencies & scripts
├── .env.example          # Template for configuration
└── README.md             # This file
```

## Development vs Production

### Development
```bash
npm run dev    # Auto-reload with nodemon
```

### Production
```bash
npm start      # Standard Node.js execution
NODE_ENV=production npm start
```

## Environment Variables

**Required:**
- `ANTHROPIC_API_KEY`: Your Anthropic API key

**Optional:**
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: development | production

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin requests
- **node-fetch**: HTTP client
- **dotenv**: Environment variables

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Server won't start | Check `.env` file exists & Node.js installed |
| API key error | Verify `ANTHROPIC_API_KEY` in `.env` |
| Port 3000 in use | Set `PORT=3001` in `.env` or close other services |
| CORS errors | Ensure server is running & browser can access it |
| No results | Check API key is valid & has quota remaining |

## Performance

- Response time: 3-5 seconds typical
- Memory usage: ~50MB base
- Scalable for typical research project loads

## Next Steps

See [DEPLOYMENT.md](../DEPLOYMENT.md) for production deployment.

