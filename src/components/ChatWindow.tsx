import React, { useRef, useEffect, useState, useCallback } from 'react';
import type { Message as MessageType, BrandingConfig, BehaviorConfig } from '../types';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';
import { QuickReplies } from './QuickReplies';

interface ChatWindowProps {
  messages: MessageType[];
  isTyping: boolean;
  suggestions: string[];
  branding: BrandingConfig;
  behavior: BehaviorConfig;
  onSendMessage: (message: string) => void;
  onClose: () => void;
}

/**
 * CloseIcon - SVG ikona zavření
 */
const CloseIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/**
 * SendIcon - SVG ikona odeslání
 */
const SendIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

/**
 * ChatWindow - Hlavní okno chatu
 */
export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isTyping,
  suggestions,
  branding,
  behavior,
  onSendMessage,
  onClose,
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll na konec při nových zprávách
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus na input při otevření
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Odeslání zprávy
  const handleSend = useCallback(() => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSendMessage(trimmed);
      setInputValue('');
    }
  }, [inputValue, onSendMessage]);

  // Klávesové zkratky
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  // Auto-resize textarea
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInputValue(e.target.value);
      // Reset height a pak nastavení podle scrollHeight
      e.target.style.height = 'auto';
      e.target.style.height = `${Math.min(e.target.scrollHeight, 100)}px`;
    },
    []
  );

  // Klik na quick reply
  const handleQuickReplySelect = useCallback(
    (suggestion: string) => {
      onSendMessage(suggestion);
    },
    [onSendMessage]
  );

  return (
    <div
      className="faq-window"
      role="dialog"
      aria-label="Chat s asistentem"
      aria-modal="true"
    >
      {/* Header */}
      <header className="faq-header">
        <div className="faq-header__avatar">
          {branding.botAvatar?.startsWith('http') ? (
            <img src={branding.botAvatar} alt={branding.botName} />
          ) : (
            branding.botAvatar || '🤖'
          )}
        </div>
        <div className="faq-header__info">
          <h2 className="faq-header__title">{branding.title}</h2>
          {branding.subtitle && (
            <p className="faq-header__subtitle">{branding.subtitle}</p>
          )}
        </div>
        <button
          type="button"
          className="faq-header__close"
          onClick={onClose}
          aria-label="Zavřít chat"
        >
          <CloseIcon />
        </button>
      </header>

      {/* Messages */}
      <div className="faq-messages" role="list" aria-live="polite">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {behavior.showQuickReplies && suggestions.length > 0 && !isTyping && (
        <QuickReplies
          suggestions={suggestions}
          onSelect={handleQuickReplySelect}
        />
      )}

      {/* Input */}
      <div className="faq-input">
        <textarea
          ref={inputRef}
          className="faq-input__field"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={behavior.placeholder || 'Napište svůj dotaz...'}
          rows={1}
          aria-label="Napište zprávu"
        />
        <button
          type="button"
          className="faq-input__send"
          onClick={handleSend}
          disabled={!inputValue.trim()}
          aria-label="Odeslat zprávu"
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
};
