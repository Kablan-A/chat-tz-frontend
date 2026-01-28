import * as React from 'react';

import { PromptContext } from '@/lib/providers/prompt';

import { ChatMessage } from './message';

export function Chat() {
  const { hasPrompt, messages } = React.useContext(PromptContext);

  if (!hasPrompt) {
    return null;
  }

  return (
    <section className="space-y-4">
      {messages.map((message, index) => (
        <ChatMessage key={index} {...message} />
      ))}
    </section>
  );
}
