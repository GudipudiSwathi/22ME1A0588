import React from 'react';
import { useURLContext } from '../context/URLContext';

const URLList = () => {
  const { urls } = useURLContext();

  return (
    <div className="url-list">
      <h3>Shortened URLs</h3>
      {urls.length === 0 ? (
        <p>No URLs have been shortened yet.</p>
      ) : (
        <ul>
          {urls.map(url => (
            <li key={url.id}>
              <span>{url.longURL}</span>
              <a href={`/${url.shortCode}`}>{`/${url.shortCode}`}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default URLList;
