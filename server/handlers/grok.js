const axios = require('axios');

async function handleGrok(message) {
  if (!process.env.GROK_API_KEY) {
    throw new Error('Grok API key not configured');
  }

  try {
    const response = await axios.post(
      'https://api.x.ai/v1/chat/completions',
      {
        model: 'grok-beta',
        messages: [
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: 1024,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      content: response.data.choices[0].message.content,
      model: 'Grok Beta',
    };
  } catch (error) {
    throw new Error(`Grok API error: ${error.message}`);
  }
}

module.exports = { handleGrok };
