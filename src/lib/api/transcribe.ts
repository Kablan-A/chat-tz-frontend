export interface TranscribeResponse {
  text: string;
}

export interface TranscribeError {
  message: string;
  code?: string;
}

export async function transcribeAudio(audioBlob: Blob): Promise<TranscribeResponse> {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.webm');

  const response = await fetch('/transcribe', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as TranscribeError;
    throw new Error(errorData.message || `Transcription failed: ${response.status}`);
  }

  const data = (await response.json()) as TranscribeResponse;
  return data;
}
