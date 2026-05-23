"use client";

import { useEffect, useState } from "react";

type Props = {
  lines: string[];
  color: string;
  dimColor: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
  speed?: number;
};

export default function TypewriterText({
  lines,
  color,
  dimColor,
  fontFamily,
  fontSize,
  lineHeight,
  letterSpacing,
  speed = 28,
}: Props) {
  const fullText = lines.join("\n");
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    setDone(false);
    const timer = setInterval(() => {
      i++;
      setDisplayed(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [fullText, speed]);

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        lineHeight,
        letterSpacing,
        whiteSpace: "pre-wrap",
        color,
      }}
    >
      {displayed}
      {!done && (
        <span
          style={{
            display: "inline-block",
            width: "0.5em",
            height: "1em",
            backgroundColor: color,
            marginLeft: "2px",
            verticalAlign: "text-bottom",
            animation: "blink 1s step-end infinite",
          }}
        />
      )}
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </div>
  );
}
