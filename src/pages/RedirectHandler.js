import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useURLContext } from '../context/URLContext';
import { Log } from '../utils/logger';

const RedirectHandler = () => {
  const { shortCode } = useParams();
  const { urls, incrementClicks } = useURLContext();

  useEffect(() => {
    const url = urls.find(u => u.shortCode === shortCode);
    if (url) {
      Log('URL redirect initiated', { shortCode, longURL: url.longURL });
      incrementClicks(shortCode);
      let redirectUrl = url.longURL;
      if (!redirectUrl.startsWith('http://') && !redirectUrl.startsWith('https://')) {
        redirectUrl = 'http://' + redirectUrl;
      }
      window.location.href = redirectUrl;
    }
  }, [shortCode, urls, incrementClicks]);

  return (
    <div className="redirect-handler">
      <h2>Redirecting...</h2>
      <p>Redirecting to: {shortCode}</p>
    </div>
  );
};

export default RedirectHandler;
