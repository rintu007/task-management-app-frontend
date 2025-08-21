// src/index.js

import React from 'react';
import ReactDOM from 'react-dom';
import './index.css'; // optional: for custom styling
import App from './App'; // import the main App component

// Render the App component into the DOM
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root') // The div where the app will be mounted
);
