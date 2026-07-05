import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Popup } from './Popup';
import './popup.css';

/**
 * Standalone reminder window entry (reminderMode === 'window'). Same exercise UI
 * as the toolbar popup, but rendered in a small auto-opened window the background
 * positions top-right. The `su-window` class makes the card fill the window;
 * Popup already calls window.close() on done/skip, which closes this window too.
 */
document.documentElement.classList.add('su-window');
document.body.classList.add('su-window');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Popup />
  </StrictMode>,
);
