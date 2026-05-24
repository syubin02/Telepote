"use client";

import { useRouter } from "next/navigation";
import { configList, SituationId } from "@/lib/typo-configs";

const sampleTexts: Record<SituationId, string> = {
  1: "오늘 하루, 수고했어요.",
  2: "리포트 마감 — 오늘",
  3: "> 분석 완료. 잘 하고 있습니다.",
};

const contextDesc: Record<SituationId, string> = {
  1: "밤, 눈이 지쳐있을 때",
  2: "이동 중, 급하게 볼 때",
  3: "AI와 정보를 주고받을 때",
};

export default function ResultPage() {
  const router = useRouter();

  return (
    <main
      style={{ backgroundColor: "#0a0a0a", minHeight: "100svh" }}
      className="flex flex-col max-w-md mx-auto px-6 py-12"
    >
      {/* Header */}
      <div className="anim-fade-up mb-3" style={{ animationDelay: "0s" }}>
        <p
          style={{ color: "#555", letterSpacing: "0.25em" }}
          className="text-xs uppercase mb-3"
        >
          Your Typography Set
        </p>
        <h2 style={{ color: "#f0f0f0", lineHeight: "1.3" }} className="text-2xl font-light">
          당신의 상황별<br />타이포 시스템
        </h2>
        <p style={{ color: "#666", lineHeight: "1.7" }} className="text-sm mt-3">
          세 가지 상황이 만든 하나의 타이포 세트예요.
          <br />몸의 상태가 달라지면, 읽는 방식도 달라지니까요.
        </p>
      </div>

      {/* Divider */}
      <div
        className="anim-fade-in"
        style={{
          borderTop: "1px solid #1e1e1e",
          margin: "28px 0",
          animationDelay: "0.3s",
        }}
      />

      {/* Three-card set */}
      <div className="flex flex-col gap-3 flex-1">
        {configList.map((c, i) => (
          <div
            key={c.id}
            className="anim-fade-up"
            style={{
              backgroundColor: c.bg,
              padding: "20px",
              animationDelay: `${0.35 + i * 0.15}s`,
            }}
          >
            {/* Label row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    color: c.dimColor,
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.15em",
                  }}
                >
                  0{c.id}
                </span>
                <span
                  style={{
                    color: c.dimColor,
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  {contextDesc[c.id as SituationId]}
                </span>
              </div>
              <span
                style={{
                  color: c.dimColor,
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.05em",
                  border: `1px solid ${c.dimColor}`,
                  padding: "2px 6px",
                }}
              >
                {c.id === 1 ? "Noto Serif KR" : c.id === 2 ? "Noto Sans KR" : "JetBrains Mono"}
              </span>
            </div>

            {/* Sample text */}
            <p
              style={{
                fontFamily: c.fontFamily,
                fontSize: c.id === 1 ? "1.15rem" : c.id === 2 ? "1rem" : "0.8rem",
                fontWeight: c.fontWeight,
                lineHeight: c.id === 1 ? "1.9" : c.id === 2 ? "1.2" : "1.7",
                letterSpacing: c.letterSpacing,
                color: c.textColor,
              }}
            >
              {sampleTexts[c.id as SituationId]}
            </p>

            {/* Typo spec tags */}
            <div className="flex gap-2 mt-4 flex-wrap">
              {[
                c.id === 1 ? "weight 300" : c.id === 2 ? "weight 700" : "weight 400",
                c.id === 1 ? "line-height 2.4" : c.id === 2 ? "line-height 1.25" : "line-height 1.9",
                c.id === 1 ? "대비 낮음" : c.id === 2 ? "대비 높음" : "고정폭",
              ].map((tag) => (
                <span
                  key={tag}
                  style={{
                    color: c.dimColor,
                    border: `1px solid ${c.dimColor}`,
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: "0.6rem",
                    padding: "2px 6px",
                    opacity: 0.7,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div
        className="anim-fade-up mt-10"
        style={{ animationDelay: "0.85s" }}
      >
        <p
          style={{ color: "#555", lineHeight: "1.7" }}
          className="text-xs text-center mb-6"
        >
          같은 내용도, 읽는 몸의 상태에 따라<br />다른 타이포가 필요해요.
        </p>
        <button
          onClick={() => router.push("/")}
          style={{
            backgroundColor: "#f0f0f0",
            color: "#0a0a0a",
            letterSpacing: "0.15em",
          }}
          className="w-full py-4 text-xs uppercase font-medium"
        >
          처음으로 돌아가기
        </button>
      </div>
    </main>
  );
}
