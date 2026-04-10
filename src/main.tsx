import React from 'react';
import ReactDOM from 'react-dom/client';
import { Providers } from '@/providers';
import { App } from '@/App';

// Poppins — headings (h1–h6 via theme typography)
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

// Inter — body copy and UI text (base fontFamily via theme typography)
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Providers>
      <App />
    </Providers>
  </React.StrictMode>,
);
