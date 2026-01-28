import { zodResolver } from '@hookform/resolvers/zod';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { CheckIcon, ChevronRightIcon, MicIcon, XIcon } from 'lucide-react';

import { AudioVisualizer } from '@/components/prompt/audio-visualizer';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { transcribeAudio } from '@/lib/api/transcribe';
import { useVoiceRecorder } from '@/lib/hooks/use-voice-recorder';
import {
  PROMPT_FORM_DEFAULT_VALUES,
  PROMPT_FORM_SCHEMA,
  type PromptFormValues,
} from '@/lib/schemas/prompt';
import { cn, hasNewLine } from '@/lib/utils';

export function PromptForm() {
  const form = useForm<PromptFormValues>({
    resolver: zodResolver(PROMPT_FORM_SCHEMA),
    defaultValues: PROMPT_FORM_DEFAULT_VALUES,
  });
  const prompt = useWatch({ control: form.control, name: 'prompt' });

  const [isTranscribing, setIsTranscribing] = useState(false);

  const {
    status: recorderStatus,
    analyserNode,
    startRecording,
    stopAndGetRecording,
    cancelRecording,
  } = useVoiceRecorder();

  const isRecording = recorderStatus === 'recording';
  const isProcessing = recorderStatus === 'processing';
  const inputHasNewLine = hasNewLine(prompt);
  const isFormSubmitting = form.formState.isSubmitting;
  const isDisabled = isFormSubmitting || isTranscribing;

  const onSubmit = async (values: PromptFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    form.reset();
    console.log('Prompt submitted:', values);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.handleSubmit(onSubmit)();
    }
  };

  const handleMicClick = async () => {
    if (isRecording) {
      return;
    }
    await startRecording();
  };

  const handleCancelRecording = () => {
    cancelRecording();
  };

  const handleAcceptRecording = async () => {
    setIsTranscribing(true);

    try {
      const audioBlob = await stopAndGetRecording();

      if (!audioBlob) {
        console.error('No audio recorded');
        return;
      }

      const { text } = await transcribeAudio(audioBlob);
      form.setValue('prompt', text, { shouldValidate: true });
    } catch (error) {
      console.error('Transcription failed:', error);
    } finally {
      setIsTranscribing(false);
    }
  };

  return (
    <Form {...form}>
      <form
        className={cn(
          'border-primary bg-background rounded-lg border-2',
          'grid grid-cols-[auto_1fr_auto]',
          !isRecording && inputHasNewLine
            ? 'grid-rows-[auto_auto] items-end gap-1.5'
            : 'items-center',
        )}
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {isRecording || isProcessing ? (
          <>
            <Button
              className="col-span-1"
              disabled={isProcessing}
              size="icon"
              type="button"
              variant="ghost"
              onClick={handleCancelRecording}
            >
              <XIcon className="size-6" />
            </Button>

            <div className="flex items-center px-3">
              <AudioVisualizer analyserNode={analyserNode} />
            </div>

            <Button
              className="col-span-1"
              disabled={isProcessing}
              isLoading={isProcessing}
              size="icon"
              type="button"
              onClick={handleAcceptRecording}
            >
              <CheckIcon className="size-6" />
            </Button>
          </>
        ) : (
          <>
            <Button
              className="col-span-1"
              disabled={isDisabled}
              size="icon"
              type="button"
              variant="ghost"
              onClick={handleMicClick}
            >
              <MicIcon className="size-6" />
            </Button>

            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem
                  className={cn(
                    'max-h-40',
                    inputHasNewLine && 'custom-scrollbar order-first col-span-3 overflow-auto',
                  )}
                >
                  <FormControl>
                    <Textarea
                      className="resize-none border-none focus-visible:ring-0"
                      disabled={isDisabled}
                      placeholder="Ask whatever you want"
                      onKeyDown={handleTextareaKeyDown}
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {inputHasNewLine && <div />}

            <Button
              className="col-span-1"
              disabled={!form.formState.isValid || isDisabled}
              isLoading={isFormSubmitting || isTranscribing}
              size="icon"
              type="submit"
            >
              <ChevronRightIcon className="size-8" />
            </Button>
          </>
        )}
      </form>
    </Form>
  );
}
