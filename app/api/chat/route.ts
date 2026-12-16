import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
} from 'ai';
import { google } from '@ai-sdk/google';

// Allow a streamed reply to run for up to 30 seconds.
export const maxDuration = 30;

export async function POST(req: Request) {
  // The chat screen sends the whole conversation so far.
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    instructions:
      'You are a friendly general-knowledge assistant. Keep answers short.',
    messages: await convertToModelMessages(messages),
  });

  // Send the reply back word by word as Gemini writes it.
  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
