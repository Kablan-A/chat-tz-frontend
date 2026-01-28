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
        isAssistant ? 'bg-accent ml-auto max-w-lg text-gray-900' : 'bg-primary max-w-sm',
      )}
    >
      <p className="text-sm first-letter:capitalize">{isAssistant ? modelText : 'you'}</p>

      <p className="text-lg whitespace-pre-wrap">{content}</p>
    </div>
  );
}
