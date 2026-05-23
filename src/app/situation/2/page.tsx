"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { configs } from "@/lib/typo-configs";
import { recordEntry, recordExit } from "@/lib/session-store";

const c = configs[2];

const items = [
  { type: "tag", text: "미확인 알림 3건" },
  { type: "urgent", text: "리포트 초안 — 오늘 마감" },
  { type: "urgent", text: "팀 미팅 응답 필요" },
  { type: "normal", text: "어제 작업 이어서" },
  { type: "meta", text: "도착까지 약 11분" },
];

export default function Situation2() {
  const router = useRouter();

  useEffect(() => {
    recordEntry(2);
    return () => recordExit(2);
  }, []);

  const handleNext = () => {
    recordExit(2);
    router.push(c.nextPath);
  };

  return (
    <main
      style={{ backgroundColor: c.bg, minHeight: "100svh" }}
      className="flex flex-col max-w-md mx-auto px-6 py-10"
    >
      <div className="flex items-center justify-between mb-10">
        <ProgressBar current={2} color={c.accentColor} dimColor="#ddd" />
        <span
          style={{
            color: c.dimColor,
            fontFamily: c.fontFamily,
            letterSpacing: "0.1em",
          }}
          className="text-xs ml-4 shrink-0"
        >
          02 / 03
        </span>
      </div>

      <p
        className="anim-fade-in text-xs uppercase mb-8"
        style={{
          color: c.accentColor,
          letterSpacing: "0.2em",
          fontFamily: c.fontFamily,
          fontWeight: c.fontWeight,
          animationDelay: "0s",
        }}
      >
        {c.label}
      </p>

      <div className="flex flex-col flex-1">
        {items.map((item, i) => (
          <div
            key={i}
            className="anim-slide-left flex items-start gap-3"
            style={{
              borderBottom: `1px solid ${i < items.length - 1 ? "#e0ddd8" : "transparent"}`,
              paddingTop: "14px",
              paddingBottom: "14px",
              animationDelay: `${i * 0.06}s`,
            }}
          >
            {item.type === "urgent" && (
              <span
                style={{
                  backgroundColor: c.accentColor,
                  color: "#fff",
                  fontFamily: c.fontFamily,
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                }}
                className="text-xs px-1.5 py-0.5 shrink-0 mt-0.5"
              >
                급
              </span>
            )}
            {item.type === "tag" && (
              <span
                style={{
                  backgroundColor: c.textColor,
                  color: c.bg,
                  fontFamily: c.fontFamily,
                  fontWeight: "700",
                }}
                className="text-xs px-1.5 py-0.5 shrink-0 mt-0.5"
              >
                ●
              </span>
            )}
            {item.type === "normal" && (
              <span
                style={{ color: c.dimColor, fontFamily: c.fontFamily }}
                className="text-xs shrink-0 mt-0.5 w-8"
              >
                —
              </span>
            )}
            {item.type === "meta" && (
              <span
                style={{ color: c.dimColor, fontFamily: c.fontFamily }}
                className="text-xs shrink-0 mt-0.5 w-8"
              >
                ⌚
              </span>
            )}
            <p
              style={{
                fontFamily: c.fontFamily,
                fontSize: item.type === "urgent" ? "1.05rem" : c.fontSize,
                fontWeight: item.type === "urgent" ? "700" : "400",
                lineHeight: c.lineHeight,
                letterSpacing: c.letterSpacing,
                color:
                  item.type === "meta"
                    ? c.dimColor
                    : item.type === "urgent"
                    ? c.textColor
                    : "#444",
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div
        className="anim-fade-in flex items-center justify-between mt-12"
        style={{ animationDelay: "0.5s" }}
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
            borderBottom: `2px solid ${c.textColor}`,
            fontFamily: c.fontFamily,
            fontWeight: "700",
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
