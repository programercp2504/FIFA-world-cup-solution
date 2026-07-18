import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { StadiumProvider } from './context/StadiumContext';
import './index.css';
import { ErrorBoundary } from './components/common/ErrorBoundary';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <StadiumProvider>
        <App />
      </StadiumProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
