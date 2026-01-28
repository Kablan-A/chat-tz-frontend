import * as React from 'react';

export interface ChatMessage {
  type: 'user' | 'assistant';
  content: string;
  model?: string;
}

interface PromptContextValue {
  hasPrompt: boolean;
  isSubmitting: boolean;
  messages: ChatMessage[];
  setIsSubmitting: (submitting: boolean) => void;
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
}

export const PromptContext = React.createContext<PromptContextValue>({} as PromptContextValue);

export function PromptProvider({ children }: { children: React.ReactNode }) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);

  const addMessage = React.useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const clearMessages = React.useCallback(() => {
    setMessages([]);
  }, []);

  const values = React.useMemo(
    () => ({
      hasPrompt: messages.length > 0,
      isSubmitting,
      setIsSubmitting,
      messages,
      addMessage,
      clearMessages,
    }),
    [isSubmitting, messages, addMessage, clearMessages],
  );

  return <PromptContext.Provider value={values}>{children}</PromptContext.Provider>;
}
