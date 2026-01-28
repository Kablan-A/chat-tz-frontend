import { z } from 'zod';

export const PROMPT_FORM_SCHEMA = z.object({
  prompt: z.string().min(1, 'Input cannot be empty'),
});

export type PromptFormValues = z.infer<typeof PROMPT_FORM_SCHEMA>;

export const PROMPT_FORM_DEFAULT_VALUES: PromptFormValues = {
  prompt: '',
};
