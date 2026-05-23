export type SituationId = 1 | 2 | 3;

export type TypoConfig = {
  id: SituationId;
  slug: string;
  label: string;
  bg: string;
  textColor: string;
  accentColor: string;
  dimColor: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing: string;
  tagline: string;
  description: string;
  nextPath: string;
  nextLabel: string;
};

export const configs: Record<SituationId, TypoConfig> = {
  1: {
    id: 1,
    slug: "night",
    label: "밤, 침대에서",
    bg: "#16120e",
    textColor: "#c4b89e",
    accentColor: "#e8d5b7",
    dimColor: "#5a4e42",
    fontFamily: "var(--font-noto-serif-kr), Georgia, serif",
    fontSize: "1.2rem",
    fontWeight: "300",
    lineHeight: "2.4",
    letterSpacing: "0.03em",
    tagline: "눈이 이미 지쳐있을 때",
    description: "지친 눈을 위한 낮은 대비 세리프",
    nextPath: "/situation/2",
    nextLabel: "다음 상황",
  },
  2: {
    id: 2,
    slug: "transit",
    label: "이동 중",
    bg: "#f0ede8",
    textColor: "#0f0f0f",
    accentColor: "#c41010",
    dimColor: "#999999",
    fontFamily: "var(--font-noto-sans-kr), 'Apple SD Gothic Neo', sans-serif",
    fontSize: "0.85rem",
    fontWeight: "700",
    lineHeight: "1.25",
    letterSpacing: "-0.025em",
    tagline: "급하게 확인해야 할 때",
    description: "빠른 스캔을 위한 고대비 고딕",
    nextPath: "/situation/3",
    nextLabel: "다음 상황",
  },
  3: {
    id: 3,
    slug: "ai",
    label: "AI와 대화",
    bg: "#0d1117",
    textColor: "#58a6ff",
    accentColor: "#79c0ff",
    dimColor: "#30363d",
    fontFamily: "var(--font-jetbrains-mono), 'SF Mono', Consolas, monospace",
    fontSize: "0.8rem",
    fontWeight: "400",
    lineHeight: "1.9",
    letterSpacing: "0.01em",
    tagline: "AI가 말을 건네올 때",
    description: "정밀한 정보를 위한 모노스페이스",
    nextPath: "/result",
    nextLabel: "결과 보기",
  },
};

export const configList = [configs[1], configs[2], configs[3]];
