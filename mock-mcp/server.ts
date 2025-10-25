import express from 'express';
import bodyParser from 'body-parser';
import { tools } from './server.const';
import { executeTool } from './server.utils';

const app = express();
const PORT = 4001;

app.use(bodyParser.json());

app.get('/tools', (_, res) => {
  res.json(tools);
});

app.post('/invoke', (req, res) => {
  const { tool, args } = req.body;

  if (!tool || args === undefined) {
    return res.status(400).json({ error: "Missing 'tool' or 'args'" });
  }

  try {
    const result = executeTool(tool, args);
    res.json({ result });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🫆 Mock iOS/macOS MCP server running at http://localhost:${PORT}`);
});
