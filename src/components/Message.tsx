import React from 'react';
import type { Message as MessageType } from '../types';

interface MessageProps {
  message: MessageType;
}

/**
 * Message - Jednotlivá zpráva v chatu
 */
export const Message: React.FC<MessageProps> = ({ message }) => {
  const isBot = message.type === 'bot';

  return (
    <div
      className={`faq-message faq-message--${message.type}`}
      role="listitem"
      aria-label={isBot ? 'Zpráva od asistenta' : 'Vaše zpráva'}
    >
      <div
        className="faq-message__content"
        // Bot messages can contain HTML
        {...(isBot
          ? { dangerouslySetInnerHTML: { __html: message.content } }
          : { children: message.content })}
      />
    </div>
  );
};
