const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Import AI handlers
const { handleClaude } = require('./handlers/claude');
const { handleChatGPT } = require('./handlers/chatgpt');
const { handleGemini } = require('./handlers/gemini');
const { handleGrok } = require('./handlers/grok');

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Chat endpoint - send message to all AI services simultaneously
app.post('/api/chat', async (req, res) => {
  const { message, enabledAIs } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const responses = {};
    const promises = [];

    // Collect all enabled AI requests
    if (enabledAIs.claude) {
      promises.push(
        handleClaude(message)
          .then(response => { responses.claude = response; })
          .catch(error => { responses.claude = { error: error.message }; })
      );
    }

    if (enabledAIs.chatgpt) {
      promises.push(
        handleChatGPT(message)
          .then(response => { responses.chatgpt = response; })
          .catch(error => { responses.chatgpt = { error: error.message }; })
      );
    }

    if (enabledAIs.gemini) {
      promises.push(
        handleGemini(message)
          .then(response => { responses.gemini = response; })
          .catch(error => { responses.gemini = { error: error.message }; })
      );
    }

    if (enabledAIs.grok) {
      promises.push(
        handleGrok(message)
          .then(response => { responses.grok = response; })
          .catch(error => { responses.grok = { error: error.message }; })
      );
    }

    // Wait for all requests
    await Promise.all(promises);

    res.json({ responses });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
