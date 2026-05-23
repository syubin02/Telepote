"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const steps = [
  { n: "01", label: "밤, 침대에서", sub: "눈이 이미 지쳐있을 때" },
  { n: "02", label: "이동 중", sub: "급하게 확인해야 할 때" },
  { n: "03", label: "AI와 대화", sub: "AI가 말을 건네올 때" },
];

export default function MainPage() {
  const router = useRouter();

  return (
    <main
      style={{ backgroundColor: "#0a0a0a" }}
      className="min-h-screen flex flex-col items-center justify-between px-6 py-16 max-w-md mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center gap-6 w-full"
      >
        <p
          style={{ color: "#555", letterSpacing: "0.3em" }}
          className="text-xs uppercase"
        >
          Typography Experience
        </p>
        <h1
          style={{ color: "#f0f0f0", letterSpacing: "-0.04em" }}
          className="text-7xl font-thin"
        >
          Telepote
        </h1>
        <p
          style={{ color: "#888", lineHeight: "1.8" }}
          className="text-sm text-center"
        >
          폰트 취향이 아닌,
          <br />
          당신의 몸 상태에 맞는 타이포를 경험하세요.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex flex-col w-full max-w-sm gap-0"
      >
        {steps.map(({ n, label, sub }, i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
            style={{ borderBottom: "1px solid #1e1e1e" }}
            className="flex items-center gap-4 py-5"
          >
            <span
              style={{
                color: "#444",
                fontFamily: "var(--font-jetbrains-mono)",
              }}
              className="text-xs w-8 shrink-0"
            >
              {n}
            </span>
            <div className="flex flex-col gap-0.5">
              <span style={{ color: "#ccc" }} className="text-sm">
                {label}
              </span>
              <span style={{ color: "#555" }} className="text-xs">
                {sub}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => router.push("/situation/1")}
        style={{
          backgroundColor: "#f0f0f0",
          color: "#0a0a0a",
          letterSpacing: "0.15em",
        }}
        className="w-full max-w-sm py-4 text-xs uppercase font-medium"
      >
        경험 시작하기
      </motion.button>
    </main>
  );
}
