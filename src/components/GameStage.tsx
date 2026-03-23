"use client";
import { Stage, Text } from "@pixi/react";
import { TextStyle } from "pixi.js";
import { useParty } from "@/hooks/useParty";

const style = new TextStyle({
  fill: "#ffffff",
  fontSize: 24,
});

export default function GameStage() {
  // PartyKit default dev port is 1999
  const { message } = useParty("localhost:1999", "dev-room");

  return (
    <Stage width={800} height={600} options={{ backgroundColor: 0x1099bb }}>
      <Text text={message} x={400} y={300} anchor={0.5} style={style} />
    </Stage>
  );
}
