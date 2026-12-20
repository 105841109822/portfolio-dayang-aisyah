import { useState, useRef, useEffect, type CSSProperties } from "react";
import { Database } from "lucide-react";
import { icons } from "./icons";

// Name, wide-screen position, narrow-screen position (percentages).
const layout = [
  ["React Native", 38, 45, 50, 33],
  ["Vite", 37, 13, 50, 10],
  ["GitHub", 63, 48, 82, 35],
  ["Python", 61, 78, 50, 58],
  ["JavaScript", 12, 46, 18, 35],
  ["CSS", 12, 80, 18, 59],
  ["HTML", 11, 16, 18, 11],
  ["Next.js", 62, 16, 82, 11],
  ["NestJS", 88, 13, 18, 82],
  ["Expo", 87, 45, 82, 58],
  ["Git", 86, 80, 82, 82],
  ["SQL", 36, 77, 50, 83],
] as const;

export function Logos({ still }: { still: boolean }) {
  const [spread, updateSpread] = useState(false);
  const cloud = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);
  function setSpread(open: boolean) {
    interacted.current = true;
    updateSpread(open);
  }
  // Show the effect once when the stack comes into view. User input takes over immediately.
  useEffect(() => {
    if (still || interacted.current) return;
    let start: number, finish: number;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start = window.setTimeout(() => {
          if (!interacted.current) updateSpread(true);
        }, 850);
        finish = window.setTimeout(() => {
          if (!interacted.current) updateSpread(false);
        }, 5200);
      },
      { threshold: 0.35 },
    );
    observer.observe(cloud.current!);
    return () => {
      observer.disconnect();
      window.clearTimeout(start);
      window.clearTimeout(finish);
    };
  }, [still]);
  return (
    <button
      type="button"
      ref={cloud}
      className="techCloud"
      aria-expanded={spread}
      aria-label={
        spread ? "Kumpulkan logo teknologi" : "Sebarkan logo teknologi"
      }
      aria-describedby="techList"
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setSpread(false);
      }}
      onBlur={() => setSpread(false)}
      onClick={(e) => {
        if (e.detail && (e.nativeEvent as PointerEvent).pointerType === "mouse")
          setSpread(true);
        else setSpread(!spread);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setSpread(false);
      }}
    >
      <span hidden id="techList">
        {layout.map(([name]) => name).join(", ")}
      </span>
      <span
        className="cloudTrigger"
        aria-hidden
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setSpread(true);
        }}
      />
      {layout.map(([name, x, y, mx, my], i) => {
        const innerCount = 4;
        const inner = i <= innerCount;
        const ringSize = inner ? innerCount : layout.length - 1 - innerCount;
        const angle = ((i - 1) * Math.PI * 2) / ringSize - Math.PI / 2;
        const r = i === 0 ? 0 : inner ? 55 : 110;
        const style = {
          "--dx": Math.round(Math.cos(angle) * r) + "px",
          "--dy": Math.round(Math.sin(angle) * r) + "px",
          "--x": x + "%",
          "--y": y + "%",
          "--mx": mx + "%",
          "--my": my + "%",
          "--period": 3.4 + (i % 6) * 0.34 + "s",
          "--phase": -i * 0.63 + "s",
          "--flight": 650 + (i % 5) * 56 + "ms",
        } as CSSProperties;
        return (
          <span
            className="techBubble"
            key={name}
            style={style}
            aria-hidden
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setSpread(true);
            }}
          >
            <span className="floater">
              {name === "SQL" ? (
                <Database strokeWidth={1.65} color="#5aceff" />
              ) : (
                <img
                  alt=""
                  draggable={false}
                  src={icons[name]}
                  data-brand={name}
                />
              )}
              <span>{name}</span>
            </span>
          </span>
        );
      })}
    </button>
  );
}
