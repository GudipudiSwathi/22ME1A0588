import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <h1>React URL Shortener</h1>
      <nav>
        <ul>
          <li><Link to="/">Shorten URL</Link></li>
          <li><Link to="/stats">Statistics</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
