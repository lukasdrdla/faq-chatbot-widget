import React from 'react';

interface ChatBubbleProps {
  isOpen: boolean;
  onClick: () => void;
  pulse?: boolean;
}

/**
 * ChatIcon - SVG ikona chatu
 */
const ChatIcon: React.FC = () => (
  <svg
    className="faq-bubble__icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

/**
 * CloseIcon - SVG ikona zavření
 */
const CloseIcon: React.FC = () => (
  <svg
    className="faq-bubble__icon"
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
 * ChatBubble - Plovoucí tlačítko pro otevření chatu
 */
export const ChatBubble: React.FC<ChatBubbleProps> = ({
  isOpen,
  onClick,
  pulse = false,
}) => {
  return (
    <button
      type="button"
      className={`faq-bubble ${isOpen ? 'faq-bubble--open' : ''} ${
        pulse && !isOpen ? 'faq-bubble--pulse' : ''
      }`}
      onClick={onClick}
      aria-label={isOpen ? 'Zavřít chat' : 'Otevřít chat'}
      aria-expanded={isOpen}
    >
      {isOpen ? <CloseIcon /> : <ChatIcon />}
    </button>
  );
};
