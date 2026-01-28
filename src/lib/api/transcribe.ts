import { extractErrorMessage } from '@/lib/api/errors';
import API from '@/lib/api/index';

export interface TranscribeResponse {
  text: string;
  language: string;
}

export const transcribeAudio = async (audioBlob: Blob): Promise<TranscribeResponse> => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.webm');

  try {
    const response = await API.post<{
      success: boolean;
      data: TranscribeResponse;
      error?: string;
      errors?: Array<{ msg: string }>;
    }>('/transcribe', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.data.success) {
      throw new Error(response.data.error || 'Transcription failed');
    }

    return response.data.data;
  } catch (error) {
    const message = extractErrorMessage(error, 'Transcription failed. Please try again.');
    throw new Error(message);
  }
};
