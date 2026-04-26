import React, { useEffect, useRef, useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Loader2Icon, SendIcon } from 'lucide-react'
import { useWebsockets } from "./hooks/useWebsockets";

export function App() {
  const [messages, setMessages] = useState<string[]>([]);
  const [message, setMessage] = useState<string>('');
  const containerRef = useRef<HTMLDivElement>(null)

  const { isLoading, sendMessage } = useWebsockets({
    url: 'https://z1oycgd011.execute-api.sa-east-1.amazonaws.com/dev',
    onMessage: (payload: string) => {
      setMessages(prevState => prevState.concat(payload));
    },
  });

  useEffect(() => {
    if (!containerRef.current) return;

    const lastMessage = containerRef.current.lastChild as Element | null;
    lastMessage?.scrollIntoView({ behavior: 'smooth' });
  }, [messages])

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();

    sendMessage({
      action: 'sendMessage',
      message,
    });
    setMessage('');
  }

  return (
    <div className="h-screen grid place-items-center bg-zinc-200 -4">
      <div className="w-full max-w-xl space-y-10">
        {isLoading && (
          <div className="flex items-center gap-2 justify-center text-muted-foreground">
            <Loader2Icon className="animate-spin" />
            <span>Entrando no chat...</span>
          </div>
        )}
        {!isLoading && (
          <>
            <div
              className="bg-white h-96 overflow-y-auto rounded-lg shadow-md shadow-black/5 p-6 space-y-4"
              ref={containerRef}
            >

              {messages.map((msg) => (
                <div
                  className="bg-zinc-50 border rounded-md p-3"
                  key={msg + Math.random()}
                >
                  {msg}
                </div>
              ))}
            </div>

            <form className="flex items-center gap-4" onSubmit={handleSubmit}>
              <Input className="bg-white" placeholder="Digite a sua mensagem" value={message} onChange={event => setMessage(event.target.value)} />
              <Button>
                <SendIcon className="size-5" />
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}