import * as React from 'react';

interface PromptContextValue {
  hasPrompt: boolean;
  isSubmitting: boolean;
  setHasPrompt: (hasPrompt: boolean) => void;
  setIsSubmitting: (submitting: boolean) => void;
}

export const PromptContext = React.createContext<PromptContextValue>({
  hasPrompt: false,
  isSubmitting: false,
  setHasPrompt: () => {},
  setIsSubmitting: () => {},
});

export function PromptProvider({ children }: { children: React.ReactNode }) {
  const [hasPrompt, setHasPrompt] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const values = React.useMemo(
    () => ({
      hasPrompt,
      setHasPrompt,
      isSubmitting,
      setIsSubmitting,
    }),
    [hasPrompt, isSubmitting],
  );

  return <PromptContext.Provider value={values}>{children}</PromptContext.Provider>;
}
