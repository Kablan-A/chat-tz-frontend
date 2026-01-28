import * as React from 'react';

import { MessageCircleIcon } from 'lucide-react';

import { PromptLoader } from '@/components/prompt/loader';
import { PromptContext } from '@/lib/providers/prompt';
import { cn } from '@/lib/utils';

export function Intro() {
  const { hasPrompt, isSubmitting } = React.useContext(PromptContext);
  const isBaseLayout = !(hasPrompt || isSubmitting);
  const isChatLayout = hasPrompt && !isSubmitting;

  return (
    <div className={cn('**:first-letter:capitalize', !isBaseLayout && 'flex items-center gap-3')}>
      <div className="bg-primary w-fit rounded-lg p-3">
        <MessageCircleIcon className="fill-foreground stroke-foreground size-5 stroke-1" />
      </div>

      {isBaseLayout && (
        <div className="mt-10">
          <p className="mb-6 text-3xl font-semibold">hi there!</p>
          <p className="mb-4 text-4xl font-semibold">what would you like to know?</p>
          <h1 className="text-secondary max-w-md text-xl font-normal">
            use one of the most common prompts below or ask your own question
          </h1>
        </div>
      )}

      {isChatLayout && <h1 className="text-4xl font-semibold">ask anything!</h1>}

      {isSubmitting && <PromptLoader />}
    </div>
  );
}
