"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { configs } from "@/lib/typo-configs";
import { recordEntry, recordExit } from "@/lib/session-store";

const c = configs[1];

const paragraphs = [
  { text: "오늘,", delay: "0.1s", accent: true },
  { text: "당신은 충분히 잘 해냈어요.", delay: "0.5s", accent: false },
  {
    text: "눈을 감아도 괜찮아요. 아직 처리하지 못한 일들은\n내일의 당신에게 잠시 빌려두기로 해요.",
    delay: "1s",
    accent: false,
  },
  { text: "천천히 숨 들이쉬고.", delay: "1.6s", accent: false },
  { text: "오늘 하루, 수고했어요.", delay: "2.1s", accent: false },
];

export default function Situation1() {
  const router = useRouter();

  useEffect(() => {
    recordEntry(1);
    return () => recordExit(1);
  }, []);

  const handleNext = () => {
    recordExit(1);
    router.push(c.nextPath);
  };

  return (
    <main
      style={{ backgroundColor: c.bg, minHeight: "100svh" }}
      className="flex flex-col max-w-md mx-auto px-7 py-10"
    >
      <div className="flex items-center justify-between mb-14">
        <ProgressBar current={1} color={c.dimColor} dimColor="#2a2016" />
        <span
          style={{
            color: c.dimColor,
            fontFamily: c.fontFamily,
            letterSpacing: "0.15em",
          }}
          className="text-xs uppercase ml-4 shrink-0"
        >
          01 / 03
        </span>
      </div>

      <p
        className="anim-fade-in text-xs uppercase mb-10"
        style={{
          color: c.dimColor,
          letterSpacing: "0.2em",
          animationDelay: "0s",
        }}
      >
        {c.label}
      </p>

      <div className="flex flex-col gap-8 flex-1">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="anim-fade-up"
            style={{
              fontFamily: c.fontFamily,
              fontSize: c.fontSize,
              fontWeight: c.fontWeight,
              lineHeight: c.lineHeight,
              letterSpacing: c.letterSpacing,
              color: p.accent ? c.accentColor : c.textColor,
              whiteSpace: "pre-line",
              animationDelay: p.delay,
            }}
          >
            {p.text}
          </p>
        ))}
      </div>

      <div
        className="anim-fade-in flex items-center justify-between mt-16"
        style={{ animationDelay: "2.8s" }}
      >
        <p
          style={{ color: c.dimColor, fontFamily: c.fontFamily }}
          className="text-xs"
        >
          {c.tagline}
        </p>
        <button
          onClick={handleNext}
          style={{
            color: c.textColor,
            borderBottom: `1px solid ${c.dimColor}`,
            fontFamily: c.fontFamily,
            letterSpacing: "0.1em",
          }}
          className="text-xs pb-0.5"
        >
          {c.nextLabel} →
        </button>
      </div>
    </main>
  );
}
