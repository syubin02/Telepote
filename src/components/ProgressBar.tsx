"use client";

type Props = {
  current: number;
  total?: number;
  color?: string;
  dimColor?: string;
};

export default function ProgressBar({
  current,
  total = 3,
  color = "#ffffff",
  dimColor = "rgba(255,255,255,0.2)",
}: Props) {
  return (
    <div className="flex gap-2 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: "2px",
            flex: 1,
            backgroundColor: i < current ? color : dimColor,
            transition: "background-color 0.4s ease",
          }}
        />
      ))}
    </div>
  );
}
