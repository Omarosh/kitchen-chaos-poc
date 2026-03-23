import type * as Party from "partykit/server";

export default class Server implements Party.Server {
  constructor(readonly room: Party.Room) {}

  onMessage(message: string, sender: Party.Connection) {
    const msg = JSON.parse(message);
    if (msg.type === "ping") {
      console.log(`Received ping from ${sender.id}:`, msg.data);
      // Broadcast to ALL clients (including sender) as per spec
      this.room.broadcast(JSON.stringify({ 
        type: "pong", 
        data: "Hello from PartyKit!" 
      }));
    }
  }
}
