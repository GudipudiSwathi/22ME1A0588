import React, { useState } from 'react';
import { useURLContext } from '../context/URLContext';
import { generateShortCode } from '../utils/generation';
import { validateUrl as validate } from '../utils/validation';
import { Log } from '../utils/logger';
import { Link } from 'react-router-dom';

const URLShortener = () => {
  const { addURL, urls } = useURLContext();
  const [longURL, setLongURL] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [error, setError] = useState('');

  const handleShorten = () => {
    Log('Starting URL shortening process');
    
    if (!validate(longURL)) {
      setError('Please enter a valid URL');
      Log('Invalid URL provided');
      return;
    }

    const code = generateShortCode();
    const newURL = {
      id: Date.now(),
      longURL,
      shortCode: code,
      createdAt: new Date().toISOString(),
      clicks: 0
    };

    addURL(newURL);
    setShortCode(code);
    setLongURL('');
    setError('');
    Log('URL shortened successfully', { shortCode: code, longURL });
  };

  return (
    <div className="url-shortener">
      <h2>URL Shortener</h2>
      <form onSubmit={(e) => { e.preventDefault(); handleShorten(); }}>
        <input
          type="url"
          placeholder="Enter long URL"
          value={longURL}
          onChange={(e) => setLongURL(e.target.value)}
          required
        />
        <button type="submit">Shorten URL</button>
      </form>
      {shortCode && (
        <div>
          <p>Short URL: <Link to={`/${shortCode}`}>{`/${shortCode}`}</Link></p>
        </div>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default URLShortener;
