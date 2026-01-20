# CONTRIBUTING.md

## Contributing Guidelines

### Code Style

- Use 4-space indentation for JavaScript and CSS
- Use semantic HTML tags (nav, main, section, article)
- Add ARIA labels and roles for accessibility
- Include JSDoc comments for functions
- Keep lines under 100 characters when possible

### Security Best Practices

- Never commit API keys or secrets to version control
- Always use environment variables for configuration
- Validate and sanitize user input on both client and server
- Use HTTPS in production
- Implement proper error handling without exposing sensitive information

### Testing

Before submitting changes:
1. Test in multiple browsers (Chrome, Firefox, Safari, Edge)
2. Test on mobile devices
3. Check browser console for errors
4. Verify accessibility with keyboard navigation
5. Test with screen reader support

### File Structure

- HTML files: Use consistent naming conventions (dash-separated)
- CSS: Organize styles logically, group related rules
- JavaScript: Keep functions focused and well-documented
- Comments: Explain the "why", not the "what"

### Commit Messages

- Use clear, descriptive commit messages
- Start with a verb (Add, Fix, Improve, Refactor)
- Example: "Fix form validation error handling on login page"

### Pull Request Process

1. Create a feature branch from main
2. Make focused changes addressing one issue
3. Update documentation as needed
4. Test thoroughly before submitting
5. Provide clear description of changes

## Reporting Issues

- Check existing issues before reporting
- Provide detailed description of the problem
- Include steps to reproduce
- Share browser and OS information
- Include error messages from console

## Questions or Need Help?

Check the README.md troubleshooting section or review existing issues for solutions.
