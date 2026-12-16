'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Chat() {
  // What the person is typing right now.
  const [input, setInput] = useState('');

  // useChat keeps the list of messages and talks to /api/chat for us.
  const { messages, sendMessage, status, error } = useChat();

  const isBusy = status === 'submitted' || status === 'streaming';

  return (
    <main className="mx-auto flex h-screen w-full max-w-2xl flex-col p-4">
      <h1 className="mb-4 text-xl font-semibold">Chatbot</h1>

      {/* The conversation */}
      <div className="flex-1 space-y-3 overflow-y-auto rounded border border-zinc-200 p-4 dark:border-zinc-800">
        {messages.length === 0 && (
          <p className="text-zinc-500">Ask me anything to get started.</p>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={message.role === 'user' ? 'text-right' : 'text-left'}
          >
            <div
              className={
                'inline-block max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 text-left ' +
                (message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100')
              }
            >
              {message.parts.map((part, i) =>
                part.type === 'text' ? <span key={i}>{part.text}</span> : null,
              )}
            </div>
          </div>
        ))}

        {status === 'submitted' && <p className="text-zinc-500">Thinking…</p>}

        {error && (
          <p className="text-red-600">
            The AI is busy right now. Please try again in a minute.
          </p>
        )}
      </div>

      {/* The text box and Send button */}
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim() || isBusy) return;
          sendMessage({ text: input });
          setInput('');
        }}
      >
        <input
          className="flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
          value={input}
          placeholder="Type a message…"
          onChange={(e) => setInput(e.currentTarget.value)}
        />
        <button
          type="submit"
          disabled={isBusy || !input.trim()}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </main>
  );
}
