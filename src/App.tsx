import { Intro } from '@/components/intro';
import { PromptForm } from '@/components/prompt/form';

export default function App() {
  return (
    <main className="mx-auto h-full min-h-screen max-w-5xl px-5 py-10">
      <Intro />

      <div className="fixed bottom-10 z-50 w-full max-w-lg">
        <PromptForm />
      </div>
    </main>
  );
}
