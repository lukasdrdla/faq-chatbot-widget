import { useState, useCallback, useRef } from 'react';
import type { Message, FAQEntry, BehaviorConfig } from '../types';
import { findBestMatch, getRandomSuggestions } from '../utils/search';

/**
 * Generuje unikátní ID pro zprávy
 */
function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Props pro useChat hook
 */
interface UseChatProps {
  faqs: FAQEntry[];
  behavior: BehaviorConfig;
  onMessageSent?: (message: string) => void;
}

/**
 * Návratový typ useChat hooku
 */
interface UseChatReturn {
  messages: Message[];
  isOpen: boolean;
  isTyping: boolean;
  suggestions: string[];
  sendMessage: (text: string) => void;
  toggleChat: () => void;
  openChat: () => void;
  closeChat: () => void;
  clearChat: () => void;
}

/**
 * Hook pro správu stavu chatu
 */
export function useChat({
  faqs,
  behavior,
  onMessageSent,
}: UseChatProps): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>(() => {
    // Přidat úvodní zprávu pokud je nastavena
    if (behavior.welcomeMessage) {
      return [
        {
          id: generateId(),
          type: 'bot',
          content: behavior.welcomeMessage,
          timestamp: new Date(),
        },
      ];
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(behavior.defaultOpen ?? false);
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(() => {
    if (behavior.quickReplies && behavior.quickReplies.length > 0) {
      return behavior.quickReplies;
    }
    return getRandomSuggestions(faqs, 3);
  });

  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const answeredFaqsRef = useRef<Set<string>>(new Set());

  /**
   * Přidá zprávu od bota s typingem
   */
  const addBotMessage = useCallback(
    (content: string, faqId?: string) => {
      const typingDelay = behavior.typingDelay ?? 800;

      setIsTyping(true);

      // Vyčistit předchozí timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      typingTimeoutRef.current = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            type: 'bot',
            content,
            timestamp: new Date(),
          },
        ]);

        // Uložit odpovězenou FAQ
        if (faqId) {
          answeredFaqsRef.current.add(faqId);
        }

        // Aktualizovat návrhy - vyloučit už odpovězené
        setSuggestions(
          getRandomSuggestions(faqs, 3, Array.from(answeredFaqsRef.current))
        );
      }, typingDelay);
    },
    [behavior.typingDelay, faqs]
  );

  /**
   * Odešle zprávu od uživatele a najde odpověď
   */
  const sendMessage = useCallback(
    (text: string) => {
      const trimmedText = text.trim();
      if (!trimmedText) return;

      // Přidat zprávu uživatele
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          type: 'user',
          content: trimmedText,
          timestamp: new Date(),
        },
      ]);

      // Callback
      onMessageSent?.(trimmedText);

      // Najít odpověď
      const result = findBestMatch(trimmedText, faqs);

      if (result) {
        addBotMessage(result.faq.answer, result.faq.id);
      } else {
        // Žádná shoda - zobrazit fallback zprávu
        const noMatchMsg =
          behavior.noMatchMessage ||
          'Bohužel jsem nenašel odpověď na váš dotaz.';
        addBotMessage(noMatchMsg);
      }
    },
    [faqs, behavior.noMatchMessage, addBotMessage, onMessageSent]
  );

  /**
   * Přepne stav chatu (otevřeno/zavřeno)
   */
  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  /**
   * Otevře chat
   */
  const openChat = useCallback(() => {
    setIsOpen(true);
  }, []);

  /**
   * Zavře chat
   */
  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  /**
   * Vymaže historii chatu
   */
  const clearChat = useCallback(() => {
    setMessages(() => {
      if (behavior.welcomeMessage) {
        return [
          {
            id: generateId(),
            type: 'bot',
            content: behavior.welcomeMessage,
            timestamp: new Date(),
          },
        ];
      }
      return [];
    });
    answeredFaqsRef.current.clear();
    setSuggestions(
      behavior.quickReplies?.length
        ? behavior.quickReplies
        : getRandomSuggestions(faqs, 3)
    );
  }, [behavior.welcomeMessage, behavior.quickReplies, faqs]);

  return {
    messages,
    isOpen,
    isTyping,
    suggestions,
    sendMessage,
    toggleChat,
    openChat,
    closeChat,
    clearChat,
  };
}
