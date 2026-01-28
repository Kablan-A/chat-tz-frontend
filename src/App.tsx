import { MessageCircleIcon } from 'lucide-react';

import { PromptForm } from './components/prompt/form';

export default function App() {
  return (
    <main className="mx-auto h-full min-h-screen max-w-5xl px-5 py-10">
      <div className="*:first-letter:capitalize">
        <div className="bg-primary mb-10 w-fit rounded-lg p-3">
          <MessageCircleIcon className="fill-foreground stroke-foreground size-5 stroke-1" />
        </div>
        <p className="mb-6 text-3xl font-semibold">hi there!</p>
        <p className="mb-4 text-4xl font-semibold">what would you like to know?</p>
        <h1 className="text-secondary max-w-md text-xl font-normal">
          use one of the most common prompts below or ask your own question
        </h1>
      </div>

      <div className="fixed bottom-10 z-50 w-full max-w-lg">
        <PromptForm />
      </div>
    </main>
  );
}
