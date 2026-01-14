import React from 'react';
import './Sidebar.css';

function Sidebar() {
  const categories = ['Technology', 'Science', 'Health', 'Politics', 'Sports'];

  return (
    <div className="sidebar">
      <h3>Topics</h3>
      <ul>
        {categories.map((cat, index) => (
          <li key={index}>{cat}</li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;