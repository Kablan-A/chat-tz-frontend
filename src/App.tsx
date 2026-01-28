import { Chat } from '@/components/layout/chat';
import { Intro } from '@/components/layout/intro';
import { PromptForm } from '@/components/prompt/form';

export default function App() {
  return (
    <main className="mx-auto flex h-full min-h-screen max-w-5xl flex-col gap-5 px-5 py-10">
      <div className="flex-1 space-y-5">
        <Intro />

        <Chat />
      </div>

      <div className="sticky bottom-10 w-full max-w-lg">
        <PromptForm />
      </div>
    </main>
  );
}
