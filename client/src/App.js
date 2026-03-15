import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import AIPanel from './components/AIPanel';
import InputArea from './components/InputArea';
import ControlPanel from './components/ControlPanel';

function App() {
  const [message, setMessage] = useState('');
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(false);
  const [enabledAIs, setEnabledAIs] = useState({
    claude: true,
    chatgpt: true,
    gemini: true,
    grok: true,
  });

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setResponses({});

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        message,
        enabledAIs,
      });

      setResponses(response.data.responses);
    } catch (error) {
      console.error('Error sending message:', error);
      setResponses({
        error: {
          error: error.message || 'Failed to send message',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAI = (ai) => {
    setEnabledAIs(prev => ({
      ...prev,
      [ai]: !prev[ai],
    }));
  };

  const handleClear = () => {
    setMessage('');
    setResponses({});
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 マルチAIチャット</h1>
        <p>Claude、ChatGPT、Gemini、Grokに同時にチャットできます</p>
      </header>

      <main className="app-main">
        <ControlPanel
          enabledAIs={enabledAIs}
          onToggleAI={handleToggleAI}
        />

        <div className="panels-container">
          <AIPanel
            name="Claude"
            icon="🤖"
            response={responses.claude}
            loading={loading && enabledAIs.claude}
          />
          <AIPanel
            name="ChatGPT"
            icon="🔮"
            response={responses.chatgpt}
            loading={loading && enabledAIs.chatgpt}
          />
          <AIPanel
            name="Gemini"
            icon="✨"
            response={responses.gemini}
            loading={loading && enabledAIs.gemini}
          />
          <AIPanel
            name="Grok"
            icon="⚡"
            response={responses.grok}
            loading={loading && enabledAIs.grok}
          />
        </div>

        <InputArea
          message={message}
          onMessageChange={setMessage}
          onSend={handleSendMessage}
          onClear={handleClear}
          loading={loading}
        />
      </main>

      <footer className="app-footer">
        <p>各AIのAPI設定環境変数が必要です: CLAUDE_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY, GROK_API_KEY</p>
      </footer>
    </div>
  );
}

export default App;
