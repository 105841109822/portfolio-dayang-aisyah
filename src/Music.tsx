import { Music2, ArrowUpRight } from "lucide-react";
let context: AudioContext | undefined;
function audio() {
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
  return context;
}
export function sound() {
  const ctx = audio(),
    s = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  s.connect(g).connect(ctx.destination);
  s.frequency.setValueAtTime(630, t);
  s.frequency.exponentialRampToValueAtTime(360, t + 0.055);
  g.gain.setValueAtTime(0.038, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.078);
  s.start();
  s.stop(t + 0.08);
}

const trackId = "2pOLzpYmuDlcbTJUXYkPSr";
export function Music() {
  return (
    <section className="wrap music" aria-label="Musik pilihan">
      <div className="panel musicgrid">
        <div>
          <small>
            <Music2 /> MUSIK PILIHAN
          </small>
          <h2>
            33x <span>Perunggu</span>
          </h2>
          <a
            className="secondary"
            target="_blank"
            rel="noopener noreferrer"
            href={"https://open.spotify.com/track/" + trackId}
          >
            Buka di Spotify <ArrowUpRight />
          </a>
        </div>
        <iframe
          title="33x oleh Perunggu di Spotify"
          src={
            "https://open.spotify.com/embed/track/" +
            trackId +
            "?utm_source=generator&theme=0"
          }
          width="100%"
          height="152"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      </div>
    </section>
  );
}
