const OpenAI = require('openai');

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function handleChatGPT(message) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await client.chat.completions.create({
    model: 'gpt-4',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: message,
      },
    ],
  });

  return {
    content: response.choices[0].message.content,
    model: 'GPT-4',
  };
}

module.exports = { handleChatGPT };
