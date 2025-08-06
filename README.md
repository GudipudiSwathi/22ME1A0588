# React URL Shortener

## Overview
This is a React-based URL shortener application that allows users to shorten long URLs, view statistics on shortened URLs, and handle redirection from short URLs to the original long URLs. The app uses React Router for client-side routing and React Context API for state management.

## Project Structure
```
react-url-shortener/
├── public/
├── src/
│   ├── components/       # Reusable components (Header, URLList)
│   ├── pages/            # URLShortener, Stats, RedirectHandler pages
│   ├── context/          # URLContext for state sharing
│   ├── middleware/       # Custom logger middleware
│   ├── utils/            # Helpers: validation, generation, logger
│   ├── App.js            # Main app component with routing
│   ├── index.js          # Entry point, wraps App with URLProvider
│   └── index.css         # Global styles
```

## Features
- **URL Shortening:** Generate unique short codes for long URLs.
- **Redirection:** Redirect users from short URLs to the original long URLs.
- **Statistics:** View click counts and creation dates for shortened URLs.
- **Logging:** Logs key events and errors for monitoring.
- **Validation:** Validates URLs before shortening.

## Installation
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the development server.
4. Open `http://localhost:3000` in your browser.

## Usage
- Navigate to the home page to shorten URLs.
- Click on generated short URLs to test redirection.
- Visit the Statistics page to view URL usage data.

## Important Notes
- The app uses client-side routing. Directly entering short URLs in the browser address bar requires server configuration to redirect all requests to `index.html`.
- Short URLs generated are clickable links within the app to ensure proper routing.

## Testing
- Critical paths tested: URL shortening, redirection, statistics display.
- For thorough testing, navigate through all pages, test edge cases, and verify logging.

## Troubleshooting
- If redirection does not work when entering short URLs directly in the browser, ensure your server supports SPA fallback routing.
- Check console logs for any errors related to URL validation or logging.

## Dependencies
- React
- React Router DOM
- UUID

## Contact
For issues or feature requests, please contact the developer.
