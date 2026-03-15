import React from 'react';
import './AIPanel.css';

function AIPanel({ name, icon, response, loading }) {
  const hasError = response && response.error;
  const hasContent = response && response.content;

  return (
    <div className="ai-panel">
      <div className="panel-header">
        <span className="panel-icon">{icon}</span>
        <span className="panel-name">{name}</span>
      </div>

      <div className="panel-content">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <span>応答待機中...</span>
          </div>
        )}

        {hasError && !loading && (
          <div className="error">
            <span className="error-icon">⚠️</span>
            <p>{response.error}</p>
          </div>
        )}

        {hasContent && !loading && (
          <div className="response-text">
            {response.content}
          </div>
        )}

        {!loading && !hasError && !hasContent && (
          <div className="empty-state">
            <p>メッセージを送信すると、ここに応答が表示されます</p>
          </div>
        )}
      </div>

      {hasContent && (
        <div className="panel-footer">
          <small>{response.model}</small>
        </div>
      )}
    </div>
  );
}

export default AIPanel;
