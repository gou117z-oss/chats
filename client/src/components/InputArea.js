import React from 'react';
import './InputArea.css';

function InputArea({ message, onMessageChange, onSend, onClear, loading }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey && !loading) {
      onSend();
    }
  };

  return (
    <div className="input-area">
      <textarea
        className="message-input"
        placeholder="メッセージを入力してください... (Ctrl+Enter で送信)"
        value={message}
        onChange={(e) => onMessageChange(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={loading}
        rows="4"
      />

      <div className="input-actions">
        <button
          className="btn btn-send"
          onClick={onSend}
          disabled={loading || !message.trim()}
        >
          {loading ? '応答待機中...' : '送信 (Ctrl+Enter)'}
        </button>
        <button
          className="btn btn-clear"
          onClick={onClear}
          disabled={loading}
        >
          クリア
        </button>
      </div>
    </div>
  );
}

export default InputArea;
