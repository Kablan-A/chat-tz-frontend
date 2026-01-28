import { useTypedText } from '@/lib/hooks/use-typed-text';

const STATUSES = [
  'analyzing your question',
  'searching knowledge',
  'forming response',
  'adding final touches',
  'almost there',
];

export function PromptLoader() {
  const typedText = useTypedText({ textList: STATUSES });

  return (
    <div className="flex items-center gap-1">
      <span className="text-secondary text-sm font-medium">{typedText}</span>
      <span className="bg-secondary inline-block h-4 w-0.5 animate-pulse" />
    </div>
  );
}
