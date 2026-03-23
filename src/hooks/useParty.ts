import { useEffect, useState } from "react";
import PartySocket from "partysocket";

export function useParty(host: string, room: string) {
  const [message, setMessage] = useState<string>("Connecting...");

  useEffect(() => {
    const ws = new PartySocket({ host, room });
    
    ws.onopen = () => {
      setMessage("Connected! Sending ping...");
      ws.send(JSON.stringify({ type: "ping", data: "Hello from PixiJS!" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "pong") {
          setMessage(`Server says: ${data.data}`);
        }
      } catch (e) {
        console.error("Failed to parse message from PartyKit:", e);
      }
    };

    return () => ws.close();
  }, [host, room]);

  return { message };
}
