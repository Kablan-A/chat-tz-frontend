import { Chat } from '@/components/layout/chat';
import { Intro } from '@/components/layout/intro';
import { PromptForm } from '@/components/prompt/form';

export default function App() {
  return (
    <main className="mx-auto h-full min-h-screen max-w-5xl space-y-5 px-5 py-10">
      <Intro />

      <Chat />

      <div className="fixed bottom-10 z-50 w-full max-w-lg">
        <PromptForm />
      </div>
    </main>
  );
}
