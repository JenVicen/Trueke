import express from 'express';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Example: proxy to Supabase (server-side) if you want to process uploads server-side
// const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${port}`);
});
