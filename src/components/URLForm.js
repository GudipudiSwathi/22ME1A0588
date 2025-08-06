import React, { useState } from 'react';
import { useURLContext } from '../context/URLContext';
import Logger from '../utils/logger';

const URLForm = ({ onUrlShortened }) => {
  const { shortenUrl, loading, error, clearError } = useURLContext();
  const [urls, setUrls] = useState([{ originalUrl: '', validity: 30, customShortCode: '' }]);

  const handleInputChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addUrlField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { originalUrl: '', validity: 30, customShortCode: '' }]);
    }
  };

  const removeUrlField = (index) => {
    if (urls.length > 1) {
      const newUrls = urls.filter((_, i) => i !== index);
      setUrls(newUrls);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    
    const results = [];
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      if (url.originalUrl.trim()) {
        const shortCode = await shortenUrl(
          url.originalUrl.trim(),
          parseInt(url.validity) || 30,
          url.customShortCode.trim() || null
        );
        if (shortCode) {
          results.push({
            originalUrl: url.originalUrl,
            shortCode,
            expiryAt: new Date(Date.now() + (parseInt(url.validity) || 30) * 60000).toISOString()
          });
        }
      }
    }
    
    if (results.length > 0) {
      Logger.info('URLs shortened successfully', results);
      onUrlShortened(results);
      setUrls([{ originalUrl: '', validity: 30, customShortCode: '' }]);
    }
  };

  return (
    <div className="url-form-container">
      <h2>URL Shortener</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        {urls.map((url, index) => (
          <div key={index} className="url-input-group">
            <div className="form-group">
              <label>URL {index + 1}:</label>
              <input
                type="url"
                value={url.originalUrl}
                onChange={(e) => handleInputChange(index, 'originalUrl', e.target.value)}
                placeholder="https://example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Validity (minutes):</label>
              <input
                type="number"
                value={url.validity}
                onChange={(e) => handleInputChange(index, 'validity', e.target.value)}
                min="1"
                max="1440"
                required
              />
            </div>
            <div className="form-group">
              <label>Custom Shortcode (optional):</label>
              <input
                type="text"
                value={url.customShortCode}
                onChange={(e) => handleInputChange(index, 'customShortCode', e.target.value)}
                placeholder="mylink"
                maxLength="20"
                pattern="[a-zA-Z0-9-]+"
              />
            </div>
            {urls.length > 1 && (
              <button type="button" onClick={() => removeUrlField(index)}>Remove</button>
            )}
          </div>
        ))}
        <div className="form-actions">
          {urls.length < 5 && (
            <button type="button" onClick={addUrlField}>Add Another URL</button>
          )}
          <button type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Shorten URLs'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default URLForm;
