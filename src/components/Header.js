import React from 'react';
import './Header.css'; // We'll create this next

function Header() {
  return (
    <div className="header">
      <div className="header-logo">
        <h1>Quora Clone</h1>
      </div>
      <div className="header-search">
        <input type="text" placeholder="Search questions..." />
      </div>
      <div className="header-menu">
        <button>Home</button>
        <button>Profile</button>
        <button>Ask Question</button>
      </div>
    </div>
  );
}

export default Header;