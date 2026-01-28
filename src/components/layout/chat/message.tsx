import Markdown from 'markdown-to-jsx/react';

import type { ChatMessage } from '@/lib/providers/prompt';
import { cn } from '@/lib/utils';

type ChatMessageProps = ChatMessage;

export function ChatMessage({ model, type, content }: ChatMessageProps) {
  const isAssistant = type === 'assistant';
  const modelText = model || 'assistant';

  return (
    <div
      className={cn(
        'text-primary-foreground rounded-lg p-3',
        isAssistant
          ? 'bg-accent max-w-xs text-gray-900 sm:max-w-xl'
          : 'bg-primary ml-auto max-w-xs sm:max-w-lg',
      )}
    >
      <p className="text-sm first-letter:capitalize">{isAssistant ? modelText : 'you'}</p>

      <p className="text-lg whitespace-pre-wrap">
        {isAssistant ? <Markdown children={content} /> : content}
      </p>
    </div>
  );
}
