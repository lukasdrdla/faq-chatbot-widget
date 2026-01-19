import React from 'react';

/**
 * TypingIndicator - Animace "bot píše"
 */
export const TypingIndicator: React.FC = () => {
  return (
    <div className="faq-typing" role="status" aria-label="Asistent píše odpověď">
      <span className="faq-typing__dot" />
      <span className="faq-typing__dot" />
      <span className="faq-typing__dot" />
    </div>
  );
};
