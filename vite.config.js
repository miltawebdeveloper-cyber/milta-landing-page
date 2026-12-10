import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * While developing (npm run dev / npm run preview) this answers the forms' POST to
 * /api/contact itself (the estimate form and the price structure request): it prints what
 * was sent in the terminal and replies "sent".
 * Nothing is emailed. The real sender is the Node server (npm start, server/server.js).
 * CONTACT_STUB=fail npm run dev  -> replies with an error, to see the failure message.
 */
function contactFormStub() {
  const handle = (req, res, next) => {
    if (req.method !== 'POST' || !req.url.split('?')[0].endsWith('/api/contact')) return next();
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      let data = body;
      try {
        data = JSON.parse(body);
      } catch {
        /* show it as received */
      }
      console.log('\n[contact form: dev stand-in, nothing emailed]', data);
      const fail = process.env.CONTACT_STUB === 'fail';
      res.statusCode = fail ? 500 : 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(fail ? { error: 'Could not deliver your message. Please try again.' } : { success: true }));
    });
  };
  return {
    name: 'contact-form-stub',
    // Block bodies on purpose: a hook that returns a function is run later by Vite.
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}

export default defineConfig({
  plugins: [react(), contactFormStub()],
  // Relative asset paths so the build works from any folder or sub-path.
  base: './',
});
