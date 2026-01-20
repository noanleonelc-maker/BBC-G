# Research Project

A comprehensive research paper management and editing platform for students, advisers, and leaders to collaborate on academic research projects.

## Features

- **Research Paper Editing**: WYSIWYG editor with formatting capabilities
- **Research Analytics**: Track research progress and analytics
- **Multi-role Support**: Student, adviser, leader, and admin dashboards
- **Submission Management**: Track and manage paper submissions
- **Timeline Tracking**: Monitor research milestones and deadlines
- **Section Management**: Organize research into chapters and sections
- **Group Collaboration**: Manage research groups and teams

## Project Structure

```
researchProject/
├── *.html              # Frontend pages for different roles and features
├── server/             # Backend Express.js server
│   ├── index.js        # Main server configuration with API routes
│   ├── server.js       # Additional server utilities
│   ├── package.json    # Node.js dependencies
│   └── start.bat       # Windows startup script
└── README.md           # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- An Anthropic API key (for research paper search functionality)

## Installation

1. Clone or download this repository
2. Navigate to the server directory:
   ```bash
   cd server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the server directory with your API key:
   ```env
   ANTHROPIC_API_KEY=your_api_key_here
   PORT=3000
   ```

## Running the Application

### Using npm
```bash
cd server
npm start
```

### Using the batch file (Windows)
```bash
cd server
start.bat
```

The server will run on `http://localhost:3000` by default.

## Configuration

### Environment Variables

- `ANTHROPIC_API_KEY`: Your Anthropic API key (required for research search)
- `PORT`: Server port (default: 3000)

## API Endpoints

### POST /api/search
Search for academic research papers

**Request body:**
```json
{
  "query": "machine learning"
}
```

**Response:**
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

## Security Notes

- **Never commit your API key to version control**
- Always use environment variables for sensitive data
- Keep `.env` files in `.gitignore`
- Use HTTPS in production
- Validate and sanitize all user inputs

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Server won't start
- Ensure Node.js is installed: `node --version`
- Check that port 3000 is not in use
- Verify `.env` file exists with `ANTHROPIC_API_KEY`

### API errors
- Verify your API key is valid
- Check network connectivity
- Review server console for error messages

### Pages not loading
- Clear browser cache
- Check browser console for JavaScript errors
- Verify server is running on correct port

## Contributing

When contributing to this project:
1. Follow the existing code style and conventions
2. Test changes in multiple browsers
3. Update documentation as needed
4. Avoid committing sensitive data or API keys

## License

This project is provided as-is for educational and research purposes.

## Support

For issues or questions, please check:
1. Console error messages (F12 in browser)
2. Server logs in terminal
3. Browser network tab for failed requests
