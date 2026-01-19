/**
 * FAQ Chatbot Widget
 *
 * Jednoduchý FAQ chatbot pro React/Next.js aplikace
 *
 * @example
 * ```tsx
 * import { FAQChatbot } from '@lukasdrdla/faq-chatbot';
 *
 * const faqs = [
 *   {
 *     id: 'hours',
 *     question: 'V kolik máte otevřeno?',
 *     keywords: ['hodiny', 'otevřeno', 'zavřeno'],
 *     answer: 'Po-Pá: 9:00-17:00'
 *   }
 * ];
 *
 * function App() {
 *   return <FAQChatbot faqs={faqs} />;
 * }
 * ```
 */

// Main component
export { FAQChatbot, default } from './components/FAQChatbot';

// Sub-components (for advanced customization)
export { ChatBubble } from './components/ChatBubble';
export { ChatWindow } from './components/ChatWindow';
export { Message } from './components/Message';
export { QuickReplies } from './components/QuickReplies';
export { TypingIndicator } from './components/TypingIndicator';

// Hooks
export { useChat } from './hooks/useChat';
export { useFAQSearch } from './hooks/useFAQSearch';

// Utilities
export { mergeConfig, validateConfig, generateCSSVariables } from './utils/config';
export { findBestMatch, tokenize, getRandomSuggestions } from './utils/search';

// Config Generator (pro snadné nastavení pro klienty)
export { generateConfig } from './templates/config-generator';
export type { ClientInfo } from './templates/config-generator';

// Types
export type {
  FAQEntry,
  FAQChatbotConfig,
  FAQChatbotProps,
  MergedConfig,
  BrandingConfig,
  ThemeConfig,
  PositionConfig,
  BehaviorConfig,
  Message as MessageType,
  MessageType as MessageTypeEnum,
  ChatState,
  SearchResult,
} from './types';
