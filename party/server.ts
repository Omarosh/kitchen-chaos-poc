import type * as Party from "partykit/server";

export default class Server implements Party.Server {
  constructor(readonly room: Party.Room) {}

  onMessage(message: string | ArrayBuffer, sender: Party.Connection) {
    if (typeof message !== "string") return;

    try {
      const msg = JSON.parse(message);
      if (msg?.type === "ping") {
        console.log(`Received ping from ${sender.id}:`, msg.data);
        // Broadcast to ALL clients (including sender) as per spec
        this.room.broadcast(JSON.stringify({ 
          type: "pong", 
          data: "Hello from PartyKit!" 
        }));
      }
    } catch (e) {
      console.error(`Failed to parse message from ${sender.id}:`, e);
    }
  }
}
