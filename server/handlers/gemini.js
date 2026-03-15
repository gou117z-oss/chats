const { GoogleGenerativeAI } = require('@google/generative-ai');

let client = null;

function initializeGemini() {
  if (!client && process.env.GEMINI_API_KEY) {
    client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return client;
}

async function handleGemini(message) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('Gemini API key not configured');
  }

  const genAI = initializeGemini();
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const result = await model.generateContent(message);
  const response = await result.response;
  const text = response.text();

  return {
    content: text,
    model: 'Gemini Pro',
  };
}

module.exports = { handleGemini };
