import { useEffect, useRef, useState } from "react";

const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || "ws://localhost:8000";


function useLiveSentiment({ onPostAnalyzed }) {
  const [status, setStatus] = useState("connecting");
  const callbackRef = useRef(onPostAnalyzed);

  useEffect(() => {
    callbackRef.current = onPostAnalyzed;
  }, [onPostAnalyzed]);

  useEffect(() => {
    let reconnectTimer = null;
    let pingTimer = null;
    let websocket = null;
    let shouldReconnect = true;

    const connect = () => {
      setStatus("connecting");
      websocket = new WebSocket(`${WS_BASE_URL}/ws/live-sentiment`);

      websocket.onopen = () => {
        setStatus("connected");
        pingTimer = window.setInterval(() => {
          if (websocket?.readyState === WebSocket.OPEN) {
            websocket.send("ping");
          }
        }, 25000);
      };

      websocket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          if (message.type === "pong") {
            return;
          }

          if (message.type === "post_analyzed" && message.data) {
            callbackRef.current?.(message.data);
          }
        } catch {
          // Ignore malformed WebSocket messages from development tools or proxies.
        }
      };

      websocket.onerror = () => {
        setStatus("error");
      };

      websocket.onclose = () => {
        if (pingTimer) {
          window.clearInterval(pingTimer);
          pingTimer = null;
        }

        setStatus("disconnected");

        if (shouldReconnect) {
          reconnectTimer = window.setTimeout(connect, 3000);
        }
      };
    };

    connect();

    return () => {
      shouldReconnect = false;
      if (reconnectTimer) {
        window.clearTimeout(reconnectTimer);
      }
      if (pingTimer) {
        window.clearInterval(pingTimer);
      }
      if (websocket) {
        websocket.close();
      }
    };
  }, []);

  return status;
}

export default useLiveSentiment;
