import { useEffect, useRef, useState } from "react";
import portrait from "./dayang.png";
export const reduce = () =>
  document.documentElement.classList.contains("quiet");

export function Intro({ onReady }: { onReady: (ready: boolean) => void }) {
  const [pct, set] = useState(0);
  useEffect(() => {
    let frame = 0,
      alive = true,
      loaded = false;
    const img = new Image();
    img.src = portrait;
    Promise.allSettled([img.decode(), document.fonts.ready]).then(
      () => (loaded = true),
    );
    const start = performance.now();
    function update(now: number) {
      if (!alive) return;
      const elapsed = now - start;
      const progress = Math.min(
        loaded || elapsed > 3600 ? 100 : 92,
        Math.round(elapsed / (reduce() ? 2 : 11)),
      );
      set(progress);
      if (progress < 100) frame = requestAnimationFrame(update);
      else onReady(true);
    }
    frame = requestAnimationFrame(update);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
    };
  }, [onReady]);
  return (
    <div role="status" className={"loader " + (pct === 100 ? "done" : "")}>
      <div>
        <strong>{pct}%</strong>
        <div>
          <span style={{ width: pct + "%" }} />
        </div>
        Memuat aset...
      </div>
    </div>
  );
}

export const passions = [
  "AI Researcher",
  "Web Developer",
  "UI/UX Designer",
  "Scientific Writer",
  "Computer Vision Enthusiast",
  "Explainable AI Enthusiast",
  "Python & SQL Enthusiast",
] as const;

export function Type({ ready, paused }: { ready: boolean; paused: boolean }) {
  const [value, setValue] = useState("");
  useEffect(() => {
    if (!ready || paused) return;
    let index = 0,
      length = 0,
      deleting = false;
    function tick() {
      const title = passions[index];
      length += deleting ? -1 : 1;
      setValue(title.slice(0, length));
      let delay = deleting ? 38 : 85;
      if (length === title.length) {
        deleting = true;
        delay = 1750;
      } else if (length === 0) {
        deleting = false;
        index = (index + 1) % passions.length;
        delay = 280;
      }
      timer = window.setTimeout(tick, delay);
    }
    // Let the intro fade away before the first letter appears.
    let timer = window.setTimeout(tick, 620);
    return () => window.clearTimeout(timer);
  }, [ready, paused]);

  return (
    <div className="type" lang="en">
      <span className="passionList">{passions.join(", ")}</span>
      <span className="passionText" aria-hidden="true">
        {paused ? passions[0] : value}
      </span>
      {!paused && <span className="typeCaret" aria-hidden="true" />}
    </div>
  );
}

// Interpolate level crossings of a moving scalar field to draw contour lines.
export function Contours() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0,
      last = -200,
      px = 0,
      py = 0,
      mx = 0,
      my = 0;
    const { sin, cos } = Math;
    function resize() {
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(devicePixelRatio, 1.6);
      c.width = w * d;
      c.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
    }
    function point(e: PointerEvent) {
      px = e.clientX;
      py = e.clientY;
    }
    function draw(now: number) {
      if (!reduce()) raf = requestAnimationFrame(draw);
      if (now - last < 85 || document.hidden) return;
      last = now;
      mx += (px - mx) * 0.08;
      my += (py - my) * 0.08;
      const t = now * 0.00016,
        step = 14,
        cols = Math.ceil(w / step) + 1,
        rows = Math.ceil(h / step) + 1;
      const f = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const x = (i * step) / 118,
            y = (j * step) / 118;
          f[i + j * cols] =
            sin(x * 1.23 + t + cos(1.44 * y)) +
            0.86 * cos(1.8 * y - 0.6 * t + sin(x * 1.5)) +
            0.38 * sin(2 * x + 2.7 * y - t) +
            0.14 * cos(5 * x - 3 * y) +
            0.065 * sin(7 * x + 6 * y + t) +
            0.45 * Math.exp(-((x - mx / 118) ** 2 + (y - my / 118) ** 2));
        }
      g.clearRect(0, 0, w, h);
      g.lineWidth = 0.85;
      g.strokeStyle = "rgba(158,161,213,.105)";
      g.beginPath();
      for (let j = 0; j < rows - 1; j++)
        for (let i = 0; i < cols - 1; i++) {
          const idx = i + j * cols,
            a = f[idx],
            b = f[idx + 1],
            d = f[idx + cols],
            e = f[idx + cols + 1],
            x = i * step,
            y = j * step;
          for (
            let z = Math.ceil(Math.min(a, b, d, e) * 2.4) / 2.4;
            z <= Math.max(a, b, d, e);
            z += 1 / 2.4
          ) {
            let first = true;
            function put(u: number, v: number) {
              if (first) g.moveTo(x + u * step, y + v * step);
              else g.lineTo(x + u * step, y + v * step);
              first = !first;
            }
            if (a < z !== b < z) put((z - a) / (b - a), 0);
            if (b < z !== e < z) put(1, (z - b) / (e - b));
            if (d < z !== e < z) put((z - d) / (e - d), 1);
            if (a < z !== d < z) put(0, (z - a) / (d - a));
          }
        }
      g.stroke();
    }
    const reset = () => {
      resize();
      if (reduce()) draw(performance.now() + 100);
    };
    resize();
    draw(0);
    window.addEventListener("resize", reset);
    window.addEventListener("pointermove", point);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", reset);
      window.removeEventListener("pointermove", point);
    };
  }, []);
  return <canvas ref={ref} className="contours" aria-hidden="true" />;
}
export function NightSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d")!;
    const still = reduce();
    let w = 0,
      h = 0,
      frame = 0,
      last = -100,
      elapsed = 0;
    let stars: {
      x: number;
      y: number;
      radius: number;
      phase: number;
      color: string;
    }[] = [];
    const colors = ["#e8eaff", "#a5ffdf", "#d8baff", "#d4d7ff"];
    function resize() {
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(2, devicePixelRatio);
      c.width = Math.round(w * d);
      c.height = Math.round(h * d);
      g.setTransform(d, 0, 0, d, 0, 0);
      let seed = 412;
      const random = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      stars = Array.from(
        { length: Math.max(90, Math.min(500, (w * h) / 3600)) },
        () => ({
          x: random() * w,
          y: random() * h,
          radius: 0.36 + random() ** 3 * 1.04,
          phase: random() * 6.28,
          color: colors[Math.floor(random() * 4)],
        }),
      );
      paint();
    }
    function meteor(
      x: number,
      y: number,
      length: number,
      intensity: number,
      color: string,
    ) {
      g.save();
      g.translate(x, y);
      g.rotate(-0.63);
      const streak = g.createLinearGradient(0, 0, length, 0);
      streak.addColorStop(0, "#fff");
      streak.addColorStop(0.09, color);
      streak.addColorStop(1, color + "00");
      g.globalAlpha = intensity;
      g.fillStyle = streak;
      g.beginPath();
      g.moveTo(0, -1.15);
      g.lineTo(length, 0);
      g.lineTo(0, 1.15);
      g.closePath();
      g.fill();
      g.shadowBlur = 9;
      g.shadowColor = color;
      g.fillStyle = "#faffff";
      g.beginPath();
      g.arc(0, 0, 1.7, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    function paint() {
      g.clearRect(0, 0, w, h);
      for (const s of stars) {
        g.globalAlpha =
          (0.52 + 0.3 * Math.sin(s.phase + elapsed * (0.6 + s.radius))) *
          Math.min(1, s.radius);
        g.fillStyle = s.color;
        g.beginPath();
        g.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        g.fill();
        if (s.radius > 1.29) {
          g.globalAlpha *= 0.57;
          g.fillRect(s.x - 0.4, s.y - 3.5, 0.8, 7);
          g.fillRect(s.x - 3.5, s.y - 0.4, 7, 0.8);
        }
      }
      g.globalAlpha = 1;
      const width = Math.min(1, w / 850);
      const trails = [
        [0.89, 0.04, 0, 1.95, 6.8],
        [0.49, 0.03, 2.6, 1.7, 7.9],
        [1.04, 0.51, 4.1, 2.15, 8.7],
        [0.34, 0.5, 5.9, 1.9, 10.4],
      ];
      trails.forEach(([x, y, delay, duration, cycle], i) => {
        const t = ((elapsed + 0.67 - delay + cycle) % cycle) / duration;
        if (t < 0 || t >= 1) return;
        const dx = t * (0.85 + 0.15 * t) * Math.min(510, w * 0.56);
        meteor(
          x * w - dx,
          y * h + dx * 0.73,
          (95 + width * 115) * (i % 2 ? 0.84 : 1),
          Math.sin(t * Math.PI) * 0.85,
          i % 2 ? "#8affcf" : "#c59aff",
        );
      });
    }
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (now - last < 33) return;
      elapsed += Math.min(0.06, (now - last) / 1000);
      last = now;
      paint();
    }
    resize();
    window.addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas className="night" ref={ref} aria-hidden="true" />;
}
export function Lanyard() {
  const rig = useRef<HTMLDivElement>(null),
    card = useRef<HTMLButtonElement>(null);
  const [back, flip] = useState(false),
    side = useRef(false);
  const motion = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    drag: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
    moved: false,
  });
  useEffect(() => {
    const s = motion.current;
    let prev = 0,
      id = 0,
      angle = 0,
      speed = 0,
      time = 0,
      started = false,
      autoReturn = 0,
      nextTurn = 10 + Math.random() * 8;
    const stage = rig.current!.parentElement!;
    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    observer.observe(stage);
    function play(now: number) {
      const dt = Math.min(0.025, (now - prev) * 0.001);
      prev = now;
      if (!visible) {
        id = requestAnimationFrame(play);
        return;
      }
      time += dt;
      if (s.drag) {
        nextTurn = time + 14;
        autoReturn = 0;
      }
      if (!reduce() && !s.drag && !side.current && time > nextTurn) {
        side.current = true;
        flip(true);
        autoReturn = time + 1.85;
        nextTurn = time + 10 + Math.random() * 12;
      }
      if (autoReturn && time >= autoReturn) {
        side.current = false;
        flip(false);
        autoReturn = 0;
      }
      if (!started && time > 1.22) {
        started = true;
        if (!reduce()) {
          s.y = -435;
          s.x = 102;
          s.vy = 175;
        }
      }
      if (!s.drag) {
        const wave = reduce() ? 0 : Math.sin(time * 1.42) * 4;
        s.vx += ((wave - s.x) * 32 - 4.4 * s.vx) * dt;
        s.vy += (-s.y * 81 - 8.1 * s.vy) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }
      const yaw = (side.current ? 180 : 0) - s.x * 0.12;
      speed += ((yaw - angle) * 36 - speed * 7) * dt;
      angle += speed * dt;
      const length = rig.current?.clientHeight || 211;
      const rotation =
        (-Math.atan2(s.x, Math.max(85, length + s.y)) * 180) / Math.PI;
      const stretch =
        Math.max(0, length + s.y) < 12
          ? 0
          : Math.hypot(s.x, length + s.y) / length;
      rig.current!.style.setProperty("--swing", rotation + "deg");
      rig.current!.style.setProperty("--stretch", String(stretch));
      card.current!.style.transform =
        "translate3d(" +
        s.x +
        "px," +
        s.y +
        "px,0) rotateZ(" +
        (rotation * 0.53 - s.vx * 0.01) +
        "deg) rotateY(" +
        angle +
        "deg) rotateX(" +
        Math.max(-18, Math.min(18, -s.vy * 0.008)) +
        "deg)";
      id = requestAnimationFrame(play);
    }
    id = requestAnimationFrame(play);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  const s = motion.current;
  return (
    <div className="stage">
      <div className="rig" ref={rig}>
        <div className="strap">
          <span>✳ Dayang Aisyah &nbsp; ✦</span>
        </div>
        <button
          className="badge"
          ref={card}
          aria-label="Kartu Dayang Aisyah, seret atau klik untuk membalik"
          aria-pressed={back}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            Object.assign(s, {
              drag: true,
              moved: false,
              sx: e.clientX,
              sy: e.clientY,
              ox: s.x,
              oy: s.y,
              vx: 0,
              vy: 0,
            });
          }}
          onPointerMove={(e) => {
            if (!s.drag) return;
            const dx = e.clientX - s.sx,
              dy = e.clientY - s.sy;
            if (Math.hypot(dx, dy) > 5) s.moved = true;
            const bound = innerWidth < 768 ? 75 : 165;
            const x = Math.max(-bound, Math.min(bound, s.ox + dx)),
              y = Math.max(-115, Math.min(105, s.oy + dy));
            s.vx = Math.min(720, Math.max(-720, (x - s.x) * 35));
            s.vy = Math.min(720, Math.max(-720, (y - s.y) * 35));
            s.x = x;
            s.y = y;
          }}
          onLostPointerCapture={() => (s.drag = false)}
          onClick={(e) => {
            if (!s.moved || !e.detail) flip((side.current = !side.current));
          }}
        >
          <span className="face">
            <span className="passTop">
              <b>AI LAB</b>
              <b>✳ INFORMATIKA</b>
            </span>
            <span className="poster">RESEARCHER</span>
            <span className="side">AI RESEARCH</span>
            <span className="foil" />
            <img src={portrait} draggable={false} alt="Dayang Aisyah" />
            <span className="linkMetal" />
            <span className="linkMetal right" />
            <span className="sticker">DAYANG AISYAH</span>
            <span className="passBottom">
              PORTFOLIO <b>S.Kom. &nbsp; / &nbsp; ID</b>
            </span>
          </span>
          <span className="face reverse">
            <strong>✳</strong>Dayang Aisyah
            <small>
              COMPUTER SCIENCE
              <br />
              INFORMATIKA
            </small>
            <span className="barcode" />
            DOMPU · INDONESIA
          </span>
        </button>
      </div>
    </div>
  );
}
