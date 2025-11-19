# Contributing to BiteBuzz

Thank you for your interest in contributing to BiteBuzz! This document provides guidelines for setting up the development environment and contributing to the project.

## Development Setup

### Prerequisites
- Node.js v14 or higher
- Git
- MongoDB (optional)
- A code editor (VS Code recommended)

### Initial Setup

1. Fork the repository on GitHub
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ingredients2recipe.git
   cd ingredients2recipe
   ```

3. Install dependencies:
   ```bash
   # Install all dependencies at once
   npm run install-all
   
   # Or manually:
   npm install        # Root dependencies
   cd server && npm install
   cd ../client && npm install
   ```

4. Set up environment variables:
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. Start development servers:
   ```bash
   # From project root - starts both servers
   npm run dev
   
   # Or manually in separate terminals:
   npm run server    # Terminal 1
   npm run client    # Terminal 2
   ```

## Project Structure

```
ingredients2recipe/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json
│
├── server/                # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── index.js          # Server entry point
│   └── package.json
│
├── start-windows.bat     # Windows startup script
├── start-unix.sh         # macOS/Linux startup script
└── package.json          # Root package file
```

## Code Style

### JavaScript/React
- Use ES6+ syntax
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic

### Formatting
- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Keep lines under 100 characters when possible

## Making Changes

1. Create a new branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes
3. Test your changes thoroughly
4. Commit with clear messages:
   ```bash
   git commit -m "Add: Brief description of changes"
   ```

### Commit Message Guidelines
- `Add:` for new features
- `Fix:` for bug fixes
- `Update:` for changes to existing features
- `Refactor:` for code restructuring
- `Docs:` for documentation changes
- `Style:` for formatting changes

## Testing

Before submitting:
1. Test on multiple browsers (Chrome, Firefox, Safari, Edge)
2. Test responsive design on mobile/tablet
3. Ensure no console errors
4. Test with and without MongoDB connection
5. Test with and without API key

## Submitting Changes

1. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Create a Pull Request on GitHub
3. Describe your changes clearly
4. Reference any related issues

## Feature Ideas

Looking to contribute? Here are some ideas:

### Frontend
- [ ] Dark/Light theme toggle
- [ ] Recipe rating system
- [ ] Search filters (cuisine, diet, time)
- [ ] Recipe sharing functionality
- [ ] Printable recipe cards
- [ ] Ingredient quantity calculator

### Backend
- [ ] User authentication
- [ ] Save favorite recipes
- [ ] Shopping list generation
- [ ] Meal planning calendar
- [ ] Nutritional information display
- [ ] Recipe recommendations based on history

### DevOps
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Production deployment guide
- [ ] Performance optimization
- [ ] Error tracking integration

## Questions or Issues?

- Open an issue on GitHub
- Check existing issues first
- Provide as much detail as possible
- Include screenshots for UI issues

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
