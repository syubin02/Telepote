"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import TypewriterText from "@/components/TypewriterText";
import { configs } from "@/lib/typo-configs";
import { recordEntry, recordExit } from "@/lib/session-store";

const c = configs[3];

const aiLines = [
  "> 오늘 당신의 집중 지수 분석 중...",
  "",
  "집중 지수  78 / 100",
  "최고 구간  오후 2:00 — 4:00",
  "평균 응답  1.4초",
  "",
  "패턴 기반 내일 추천 루틴을 생성했습니다.",
  "저장할까요?  [Y/n]",
];

export default function Situation3() {
  const router = useRouter();

  useEffect(() => {
    recordEntry(3);
    return () => recordExit(3);
  }, []);

  const handleNext = () => {
    recordExit(3);
    router.push(c.nextPath);
  };

  return (
    <main
      style={{ backgroundColor: c.bg, minHeight: "100svh" }}
      className="flex flex-col max-w-md mx-auto px-6 py-10"
    >
      <div className="flex items-center justify-between mb-14">
        <ProgressBar current={3} color={c.accentColor} dimColor={c.dimColor} />
        <span
          style={{
            color: c.dimColor,
            fontFamily: c.fontFamily,
            letterSpacing: "0.1em",
          }}
          className="text-xs ml-4 shrink-0"
        >
          03 / 03
        </span>
      </div>

      <p
        className="anim-fade-in text-xs uppercase mb-10"
        style={{
          color: c.dimColor,
          letterSpacing: "0.2em",
          fontFamily: c.fontFamily,
          animationDelay: "0s",
        }}
      >
        {c.label}
      </p>

      <div className="flex-1 anim-fade-up" style={{ animationDelay: "0.3s" }}>
        <div
          style={{
            border: `1px solid ${c.dimColor}`,
            padding: "20px",
          }}
        >
          <div
            style={{ borderBottom: `1px solid ${c.dimColor}` }}
            className="flex gap-1.5 pb-3 mb-4"
          >
            {["#ff5f57", "#febc2e", "#28c840"].map((dot, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: dot,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                }}
              />
            ))}
          </div>

          <TypewriterText
            lines={aiLines}
            color={c.textColor}
            dimColor={c.dimColor}
            fontFamily={c.fontFamily}
            fontSize={c.fontSize}
            lineHeight={c.lineHeight}
            letterSpacing={c.letterSpacing}
            speed={22}
          />
        </div>
      </div>

      <div
        className="anim-fade-in flex items-center justify-between mt-12"
        style={{ animationDelay: "0.6s" }}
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
            color: c.accentColor,
            borderBottom: `1px solid ${c.dimColor}`,
            fontFamily: c.fontFamily,
            letterSpacing: "0.05em",
          }}
          className="text-xs pb-0.5"
        >
          {c.nextLabel} →
        </button>
      </div>
    </main>
  );
}
