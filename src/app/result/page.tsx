"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { configList, configs, SituationId } from "@/lib/typo-configs";
import { getDurations, getRecommendedId } from "@/lib/session-store";

const sampleTexts: Record<SituationId, string> = {
  1: "오늘 하루, 수고했어요.",
  2: "리포트 마감 — 오늘",
  3: "> 분석 완료. 잘 하고 있습니다.",
};

export default function ResultPage() {
  const router = useRouter();
  const [recommended, setRecommended] = useState<SituationId>(1);
  const [selected, setSelected] = useState<SituationId | null>(null);
  const [durations, setDurations] = useState<Record<number, number>>({});

  useEffect(() => {
    setDurations(getDurations());
    setRecommended(getRecommendedId() as SituationId);
  }, []);

  return (
    <main
      style={{ backgroundColor: "#0a0a0a", minHeight: "100svh" }}
      className="flex flex-col max-w-md mx-auto px-6 py-12"
    >
      <div className="anim-fade-up mb-12" style={{ animationDelay: "0s" }}>
        <p
          style={{ color: "#555", letterSpacing: "0.25em" }}
          className="text-xs uppercase mb-3"
        >
          Result
        </p>
        <h2 style={{ color: "#f0f0f0" }} className="text-2xl font-light">
          당신의 타이포 세트
        </h2>
        <p style={{ color: "#666" }} className="text-sm mt-2">
          가장 편했던 상황을 골라보세요.
        </p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        {configList.map((c, i) => {
          const isRecommended = c.id === recommended;
          const isSelected = selected === c.id;
          const durationSec = Math.round((durations[c.id] || 0) / 1000);

          return (
            <button
              key={c.id}
              className="anim-fade-up text-left transition-all duration-300"
              style={{
                backgroundColor: isSelected ? c.bg : "#111",
                border: isSelected
                  ? `1.5px solid ${c.accentColor}`
                  : "1.5px solid #1e1e1e",
                padding: "20px",
                animationDelay: `${0.15 + i * 0.12}s`,
              }}
              onClick={() => setSelected(c.id as SituationId)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span
                    style={{
                      backgroundColor: isSelected ? c.accentColor : "#333",
                      color: isSelected ? c.bg : "#888",
                      fontFamily: "var(--font-jetbrains-mono)",
                      transition: "all 0.3s",
                    }}
                    className="text-xs px-2 py-0.5"
                  >
                    0{c.id}
                  </span>
                  <span
                    style={{ color: isSelected ? c.accentColor : "#888", transition: "color 0.3s" }}
                    className="text-xs"
                  >
                    {c.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {isRecommended && !selected && (
                    <span
                      style={{
                        color: "#888",
                        border: "1px solid #333",
                        fontFamily: "var(--font-jetbrains-mono)",
                      }}
                      className="text-xs px-1.5 py-0.5"
                    >
                      추천
                    </span>
                  )}
                  {durationSec > 0 && (
                    <span
                      style={{ color: "#444", fontFamily: "var(--font-jetbrains-mono)" }}
                      className="text-xs"
                    >
                      {durationSec}s
                    </span>
                  )}
                </div>
              </div>

              <p
                style={{
                  fontFamily: c.fontFamily,
                  fontSize: c.id === 1 ? "1.1rem" : c.id === 2 ? "0.9rem" : "0.8rem",
                  fontWeight: c.fontWeight,
                  lineHeight: c.id === 1 ? "1.9" : c.id === 2 ? "1.2" : "1.7",
                  letterSpacing: c.letterSpacing,
                  color: isSelected ? c.textColor : "#555",
                  transition: "color 0.3s",
                }}
              >
                {sampleTexts[c.id as SituationId]}
              </p>

              <p
                style={{
                  color: isSelected ? c.dimColor : "#333",
                  transition: "color 0.3s",
                }}
                className="text-xs mt-3"
              >
                {c.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-10 min-h-[80px] flex items-center justify-center">
        {selected ? (
          <div
            className="anim-fade-up flex flex-col gap-4 w-full"
            style={{ animationDelay: "0s" }}
          >
            <p
              style={{
                color: configs[selected].accentColor,
                fontFamily: configs[selected].fontFamily,
              }}
              className="text-center text-sm"
            >
              {selected === 1 && "편안한 밤을 위한 세리프."}
              {selected === 2 && "빠른 판단을 위한 고딕."}
              {selected === 3 && "정밀한 대화를 위한 모노스페이스."}
            </p>
            <button
              onClick={() => router.push("/")}
              style={{
                backgroundColor: configs[selected].accentColor,
                color: configs[selected].bg,
                letterSpacing: "0.15em",
                fontFamily: configs[selected].fontFamily,
              }}
              className="w-full py-4 text-xs uppercase font-medium"
            >
              처음으로 돌아가기
            </button>
          </div>
        ) : (
          <p style={{ color: "#444" }} className="text-xs text-center">
            카드를 선택하면 당신의 타이포 세트가 확정됩니다.
          </p>
        )}
      </div>
    </main>
  );
}
