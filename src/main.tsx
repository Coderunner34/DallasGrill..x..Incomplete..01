
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { initializeStorage } from './utils/storage';
// @ts-ignore CSS is processed by the bundler and has no TypeScript declarations.
import './styles/index.css';

// Initialize persistent application data before rendering React.
initializeStorage();

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'Dallas Grill: Root element #root was not found in index.html.'
  );
}

createRoot(rootElement).render(<App />);
