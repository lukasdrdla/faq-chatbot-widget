import React, { useEffect, useCallback } from 'react';
import type { FAQChatbotProps } from '../types';
import { mergeConfig, generateCSSVariables, getPositionStyles } from '../utils/config';
import { useChat } from '../hooks/useChat';
import { ChatBubble } from './ChatBubble';
import { ChatWindow } from './ChatWindow';
import '../styles/chatbot.css';

/**
 * FAQChatbot - Hlavní komponenta FAQ chatbota
 *
 * @example
 * ```tsx
 * <FAQChatbot
 *   faqs={[
 *     { id: '1', question: 'Otevírací doba?', keywords: ['hodiny', 'otevřeno'], answer: 'Po-Pá 9-17' }
 *   ]}
 *   theme={{ primaryColor: '#ff6b6b' }}
 *   branding={{ title: 'Potřebujete pomoc?' }}
 * />
 * ```
 */
export const FAQChatbot: React.FC<FAQChatbotProps> = ({
  faqs,
  branding,
  theme,
  position,
  behavior,
  onMessageSent,
  onToggle,
  className,
}) => {
  // Merge s výchozími hodnotami
  const config = mergeConfig({ faqs, branding, theme, position, behavior });

  // Chat state management
  const {
    messages,
    isOpen,
    isTyping,
    suggestions,
    sendMessage,
    toggleChat,
    closeChat,
  } = useChat({
    faqs,
    behavior: config.behavior,
    onMessageSent,
  });

  // Callback při změně stavu chatu
  useEffect(() => {
    onToggle?.(isOpen);
  }, [isOpen, onToggle]);

  // Escape pro zavření
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeChat();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeChat]);

  // CSS variables pro theming
  const cssVariables = generateCSSVariables(config.theme);

  // Position styles
  const positionStyles = getPositionStyles(config.position);

  // Kombinovaný styl
  const containerStyle: React.CSSProperties = {
    ...positionStyles,
    ...cssVariables,
  } as React.CSSProperties;

  // Handle send s callback
  const handleSendMessage = useCallback(
    (message: string) => {
      sendMessage(message);
    },
    [sendMessage]
  );

  return (
    <div
      className={`faq-chatbot ${className || ''}`}
      style={containerStyle}
    >
      {isOpen ? (
        <ChatWindow
          messages={messages}
          isTyping={isTyping}
          suggestions={suggestions}
          branding={config.branding}
          behavior={config.behavior}
          onSendMessage={handleSendMessage}
          onClose={closeChat}
        />
      ) : (
        <ChatBubble
          isOpen={isOpen}
          onClick={toggleChat}
          pulse={messages.length <= 1} // Pulse pokud ještě nebyla konverzace
        />
      )}
    </div>
  );
};

// Default export pro jednodušší import
export default FAQChatbot;
