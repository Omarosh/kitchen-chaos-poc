"use client";

import { Application, extend } from "@pixi/react";
import { Text, TextStyle } from "pixi.js";
import { useParty } from "@/hooks/useParty";

// Register PixiJS components to be used as JSX elements
extend({ Text });

const textStyle = new TextStyle({
  fill: "#ffffff",
  fontSize: 24,
});

export default function GameStage() {
  const { message } = useParty("localhost:1999", "dev-room");

  return (
    <Application width={800} height={600} background={0x1099bb}>
      {/* @ts-ignore */}
      <pixiText text={message} x={400} y={300} anchor={0.5} style={textStyle} />
    </Application>
  );
}
