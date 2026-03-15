import React from 'react';
import './ControlPanel.css';

function ControlPanel({ enabledAIs, onToggleAI }) {
  const ais = [
    { key: 'claude', label: 'Claude', icon: '🤖' },
    { key: 'chatgpt', label: 'ChatGPT', icon: '🔮' },
    { key: 'gemini', label: 'Gemini', icon: '✨' },
    { key: 'grok', label: 'Grok', icon: '⚡' },
  ];

  return (
    <div className="control-panel">
      <div className="control-title">使用するAIを選択:</div>
      <div className="control-toggles">
        {ais.map(ai => (
          <label key={ai.key} className="toggle-label">
            <input
              type="checkbox"
              checked={enabledAIs[ai.key]}
              onChange={() => onToggleAI(ai.key)}
              className="toggle-input"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">
              <span className="toggle-icon">{ai.icon}</span>
              {ai.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default ControlPanel;
