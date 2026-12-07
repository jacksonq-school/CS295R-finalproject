//<!-- Quentin Jackson, 12/6/26 -->

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// <!-- grabs the root from index.html and renders out app-->
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);