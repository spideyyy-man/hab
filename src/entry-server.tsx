import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * Build-time render of the whole page (used by scripts/prerender.mjs).
 * Effects don't run here, so all animation, storage and DOM work stays client-side;
 * the client then hydrates this exact markup.
 */
export function render() {
  return renderToString(<App />);
}
