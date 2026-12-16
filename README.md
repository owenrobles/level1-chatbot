# Level 1 Chatbot – Gemini Streaming Chat

A simple AI chatbot built with Next.js that answers questions using Google Gemini. Replies stream onto the screen word by word as Gemini writes them, instead of appearing all at once.

## Tech used

- **Next.js** (App Router)
- **TypeScript**
- **Vercel AI SDK** (`ai`, `@ai-sdk/react`, `@ai-sdk/google`)
- **Google Gemini**

## How to run it

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a file named `.env.local` in the project folder and add your own Gemini API key (get one from [Google AI Studio](https://aistudio.google.com/apikey)):

   ```
   GOOGLE_GENERATIVE_AI_API_KEY=your-key-here
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

   Then open [http://localhost:3000](http://localhost:3000).

## How it works

- **Chat screen** (`app/page.tsx`): you type a message, and the page sends the whole conversation to the server.
- **Route** (`app/api/chat/route.ts`): the server receives the messages and passes them to Gemini through the Vercel AI SDK.
- **Gemini**: the model writes its answer, which is streamed back to the chat screen piece by piece.

## Screenshot

![Screenshot of the chatbot](screenshot.png)
