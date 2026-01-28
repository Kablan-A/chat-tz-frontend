import { extractErrorMessage } from '@/lib/api/errors';
import API from '@/lib/api/index';

export interface PromptResponse {
  response: string;
  model: string;
}

export const sendPrompt = async (prompt: string): Promise<PromptResponse> => {
  try {
    const response = await API.post<{
      success: boolean;
      data: PromptResponse;
      error?: string;
      errors?: Array<{ msg: string }>;
    }>('/prompt', {
      prompt,
    });

    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to process prompt');
    }

    return response.data.data;
  } catch (error) {
    const message = extractErrorMessage(error, 'Failed to process prompt. Please try again.');
    throw new Error(message);
  }
};
