import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // No extension needed once "type": "module" is removed

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);