/**
 * FAQ Chatbot Widget - TypeScript Definitions
 */

/**
 * Jednotlivá FAQ položka
 */
export interface FAQEntry {
  /** Unikátní identifikátor */
  id: string;
  /** Zobrazená otázka */
  question: string;
  /** Klíčová slova pro matching (lowercase) */
  keywords: string[];
  /** Alternativní formulace otázky */
  patterns?: string[];
  /** Odpověď (může obsahovat HTML) */
  answer: string;
  /** Volitelná kategorie pro seskupení */
  category?: string;
}

/**
 * Konfigurace brandingu
 */
export interface BrandingConfig {
  /** Hlavní titulek v hlavičce */
  title: string;
  /** Podtitulek (volitelný) */
  subtitle?: string;
  /** Jméno bota */
  botName: string;
  /** Avatar bota (URL nebo emoji) */
  botAvatar?: string;
  /** Logo společnosti (URL) */
  companyLogo?: string;
}

/**
 * Konfigurace vzhledu/theme
 */
export interface ThemeConfig {
  /** Hlavní barva (tlačítka, odkazy) */
  primaryColor: string;
  /** Barva pozadí chat okna */
  backgroundColor?: string;
  /** Barva zpráv uživatele */
  userMessageColor?: string;
  /** Barva zpráv bota */
  botMessageColor?: string;
  /** Barva textu */
  textColor?: string;
  /** Font family */
  fontFamily?: string;
  /** Border radius */
  borderRadius?: string;
}

/**
 * Konfigurace pozice widgetu
 */
export interface PositionConfig {
  /** Umístění na stránce */
  placement: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  /** Horizontální odsazení (px) */
  offsetX?: number;
  /** Vertikální odsazení (px) */
  offsetY?: number;
}

/**
 * Konfigurace chování
 */
export interface BehaviorConfig {
  /** Otevřít chat při načtení stránky */
  defaultOpen?: boolean;
  /** Zobrazit rychlé návrhy otázek */
  showQuickReplies?: boolean;
  /** Rychlé návrhy otázek */
  quickReplies?: string[];
  /** Placeholder v input poli */
  placeholder?: string;
  /** Zpráva když se nenajde odpověď */
  noMatchMessage?: string;
  /** Zpoždění "bot píše" v ms */
  typingDelay?: number;
  /** Úvodní zpráva */
  welcomeMessage?: string;
}

/**
 * Kompletní konfigurace FAQ Chatbota
 */
export interface FAQChatbotConfig {
  /** Seznam FAQ položek */
  faqs: FAQEntry[];
  /** Konfigurace brandingu */
  branding?: Partial<BrandingConfig>;
  /** Konfigurace vzhledu */
  theme?: Partial<ThemeConfig>;
  /** Konfigurace pozice */
  position?: Partial<PositionConfig>;
  /** Konfigurace chování */
  behavior?: Partial<BehaviorConfig>;
}

/**
 * Sloučená konfigurace s výchozími hodnotami (všechny povinné)
 */
export interface MergedConfig {
  faqs: FAQEntry[];
  branding: BrandingConfig;
  theme: ThemeConfig;
  position: PositionConfig;
  behavior: BehaviorConfig;
}

/**
 * Typ zprávy v chatu
 */
export type MessageType = 'user' | 'bot';

/**
 * Jednotlivá zpráva v chatu
 */
export interface Message {
  /** Unikátní ID zprávy */
  id: string;
  /** Typ zprávy */
  type: MessageType;
  /** Obsah zprávy */
  content: string;
  /** Časová značka */
  timestamp: Date;
}

/**
 * Stav chatu
 */
export interface ChatState {
  /** Seznam zpráv */
  messages: Message[];
  /** Je chat otevřený? */
  isOpen: boolean;
  /** Bot právě píše? */
  isTyping: boolean;
}

/**
 * Výsledek vyhledávání FAQ
 */
export interface SearchResult {
  /** Nalezená FAQ položka */
  faq: FAQEntry;
  /** Skóre shody (0-1) */
  score: number;
}

/**
 * Props pro FAQChatbot komponentu
 */
export interface FAQChatbotProps extends FAQChatbotConfig {
  /** Callback při odeslání zprávy */
  onMessageSent?: (message: string) => void;
  /** Callback při otevření/zavření chatu */
  onToggle?: (isOpen: boolean) => void;
  /** Custom CSS třída */
  className?: string;
}
