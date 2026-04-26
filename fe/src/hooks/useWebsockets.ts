import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface IUseWebSocketsOptions {
  url: string;
  onMessage: (data: string) => void;
}

export function useWebsockets({ url, onMessage }: IUseWebSocketsOptions) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const memoizedOnMessage = useRef(onMessage);

  useLayoutEffect(() => {
    memoizedOnMessage.current = onMessage;
  }, [onMessage])

  const websocket = useRef<WebSocket>(null)

  useEffect(() => {
    const ws = new WebSocket(url);
    websocket.current = ws;

    function handleNewMessage(event: MessageEvent<string>) {
      const data = JSON.parse(event.data);
      memoizedOnMessage.current(data);
    }

    function handleOpen() {
      setIsLoading(false);
    }

    function handleError() {
      setHasError(true);
    }

    ws.addEventListener('message', handleNewMessage);
    ws.addEventListener('open', handleOpen)
    ws.addEventListener('error', handleError)

    return () => {
      ws.removeEventListener('message', handleNewMessage);
      ws.removeEventListener('open', handleOpen);
      ws.removeEventListener('error', handleError);
      ws.close();
      websocket.current = null;
    };
  }, [url]);

  const sendMessage = useCallback((data: { action: string; [k: string]: any }) => {
    websocket.current?.send(JSON.stringify(data));
  }, []);

  return {
    isLoading,
    hasError,
    sendMessage,
  }
}