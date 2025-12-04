import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import MenuPage from './MenuPage';

// Simple hash-based router
function Router() {
  const [currentPage, setCurrentPage] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Route to menu page
  if (currentPage === '#/menu' || currentPage === '#menu-page') {
    return <MenuPage />;
  }

  // Default to home page
  return <App />;
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);