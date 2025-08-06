import React from 'react';
import { useURLContext } from '../context/URLContext';
import { Log } from '../utils/logger';

const Stats = () => {
  const { urls } = useURLContext();
  
  Log('Stats page loaded', { urlCount: urls.length });

  return (
    <div className="stats">
      <h2>URL Statistics</h2>
      {urls.length === 0 ? (
        <p>No URLs have been shortened yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Original URL</th>
              <th>Short Code</th>
              <th>Clicks</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {urls.map(url => (
              <tr key={url.id}>
                <td>{url.longURL}</td>
                <td><a href={`/${url.shortCode}`}>{url.shortCode}</a></td>
                <td>{url.clicks}</td>
                <td>{new Date(url.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Stats;
