import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Wait 1.5s to mimic old simulation if no webhook was found, 
  // or actually hit the webhook if it's there.
  app.post('/api/request-setup', async (req, res) => {
    try {
      const { DISCORD_WEBHOOK_URL } = process.env;
      
      if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes("PASTE_WEBHOOK_HERE")) {
        // Simulate a successful request for preview purposes
        await new Promise(resolve => setTimeout(resolve, 1500));
        res.status(200).json({ success: true, message: 'Simulated request sent' });
        return;
      }

      const payload = req.body;

      const response = await fetch(DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Discord API returned ${response.status}`);
      }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error posting to Discord:', error);
      res.status(500).json({ success: false, error: 'Failed to send request' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
