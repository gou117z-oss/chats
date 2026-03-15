const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

async function handleClaude(message) {
  if (!process.env.CLAUDE_API_KEY) {
    throw new Error('Claude API key not configured');
  }

  const response = await client.messages.create({
    model: 'claude-opus-4-1',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: message,
      },
    ],
  });

  return {
    content: response.content[0].text,
    model: 'Claude Opus 4.1',
  };
}

module.exports = { handleClaude };
