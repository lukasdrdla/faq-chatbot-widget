/**
 * FAQ Chatbot Widget - Standalone Embeddable Version
 *
 * Použití:
 * ```html
 * <script src="faq-widget.min.js"></script>
 * <script>
 *   window.initFAQChatbot({
 *     faqs: [
 *       { id: '1', question: 'Otevírací doba?', keywords: ['hodiny'], answer: 'Po-Pá 9-17' }
 *     ],
 *     theme: { primaryColor: '#007bff' }
 *   });
 * </script>
 * ```
 */

import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { FAQChatbot } from './components/FAQChatbot';
import type { FAQChatbotConfig } from './types';
import { validateConfig } from './utils/config';

// Globální reference na root
let chatbotRoot: Root | null = null;
let chatbotContainer: HTMLDivElement | null = null;

/**
 * Inicializuje FAQ Chatbot widget
 */
function initFAQChatbot(config: FAQChatbotConfig): void {
  // Validace konfigurace
  if (!validateConfig(config)) {
    console.error('[FAQChatbot] Neplatná konfigurace. Zkontrolujte faqs pole.');
    return;
  }

  // Odstranit předchozí instanci pokud existuje
  if (chatbotRoot) {
    chatbotRoot.unmount();
    chatbotContainer?.remove();
  }

  // Vytvořit kontejner
  chatbotContainer = document.createElement('div');
  chatbotContainer.id = 'faq-chatbot-widget';
  document.body.appendChild(chatbotContainer);

  // Vytvořit React root a renderovat
  chatbotRoot = createRoot(chatbotContainer);
  chatbotRoot.render(React.createElement(FAQChatbot, config));

  console.log('[FAQChatbot] Widget inicializován');
}

/**
 * Zničí FAQ Chatbot widget
 */
function destroyFAQChatbot(): void {
  if (chatbotRoot) {
    chatbotRoot.unmount();
    chatbotRoot = null;
  }
  if (chatbotContainer) {
    chatbotContainer.remove();
    chatbotContainer = null;
  }
  console.log('[FAQChatbot] Widget odstraněn');
}

// Expose to global scope
declare global {
  interface Window {
    initFAQChatbot: typeof initFAQChatbot;
    destroyFAQChatbot: typeof destroyFAQChatbot;
    FAQChatbotConfig?: FAQChatbotConfig;
  }
}

window.initFAQChatbot = initFAQChatbot;
window.destroyFAQChatbot = destroyFAQChatbot;

// Auto-inicializace pokud existuje window.FAQChatbotConfig
if (typeof window !== 'undefined') {
  // Počkat na DOMContentLoaded
  const autoInit = () => {
    if (window.FAQChatbotConfig) {
      initFAQChatbot(window.FAQChatbotConfig);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
}

// Export pro možné použití v bundlerech
export { initFAQChatbot, destroyFAQChatbot };
