import React from 'react';

interface QuickRepliesProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  label?: string;
}

/**
 * QuickReplies - Rychlé návrhy otázek
 */
export const QuickReplies: React.FC<QuickRepliesProps> = ({
  suggestions,
  onSelect,
  label = 'Časté dotazy:',
}) => {
  if (!suggestions.length) return null;

  return (
    <div className="faq-quick-replies" role="group" aria-label={label}>
      <span className="faq-quick-replies__label">{label}</span>
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          type="button"
          className="faq-quick-reply"
          onClick={() => onSelect(suggestion)}
          aria-label={`Zeptat se: ${suggestion}`}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
};
