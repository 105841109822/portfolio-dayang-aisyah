import { useRef, useState, useEffect } from "react";
import { Award } from "lucide-react";
import { studies } from "./data";
const lab = "Laboratorium Informatika, Universitas Muhammadiyah Makassar";
export const certificates = [
  {
    title: "MikroTik Certified Network Associate",
    issuer: "MikroTik",
    date: "19 Juli 2025 – 19 Juli 2028",
    category: "Jaringan",
    desc: "Sertifikasi MTCNA untuk administrasi jaringan MikroTik. Berlaku selama tiga tahun sejak tanggal penerbitan.",
  },
  {
    title: "Pemakalah ICIC 2026",
    issuer: "ICIC-APTIKOM · IEEE Indonesia Section",
    date: "8–9 Oktober 2026",
    category: "Riset",
    desc:
      "Certificate of Appreciation untuk presentasi di Universitas Atma Jaya Yogyakarta. " +
      studies[1].paper,
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy · Universitas Muhammadiyah Makassar",
    date: "31 Juli 2025",
    category: "Jaringan",
    desc: "Dasar keamanan siber dalam program Cisco Networking Academy.",
  },
  {
    title: "Scientific Article Writing and Publishing Workshop",
    issuer:
      "SCIENTIA INNOVARE · Fakultas Teknik, Universitas Muhammadiyah Makassar",
    date: "15 November 2025",
    category: "Riset",
    desc: "Lokakarya penulisan dan publikasi artikel ilmiah pada jurnal terindeks Scopus dan SINTA.",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: lab,
    date: "2024",
    category: "AI & Data",
    desc: "Strategi pemecahan masalah, penalaran, dasar pembelajaran mesin, dan implementasi model AI.",
  },
  {
    title: "Next.js Essentials and Advanced Web Development",
    issuer: lab,
    date: "2024",
    category: "Pemrograman",
    desc: "Pengembangan aplikasi web dengan Next.js, perenderan di server, serta optimasi kinerja aplikasi.",
  },
  {
    title: "Nest.js, Docker, and Advanced API Architectures",
    issuer: lab,
    date: "",
    category: "Pemrograman",
    desc: "Pengembangan API dengan Nest.js, operasi CRUD, dan penerapan aplikasi menggunakan kontainer Docker.",
  },
  {
    title: "MikroTik Networking and IP Mastery Lab",
    issuer: lab,
    date: "2024",
    category: "Jaringan",
    desc: "Praktikum konfigurasi router MikroTik, dasar jaringan, dan pengelolaan alamat IP.",
  },
  {
    title: "Database Systems",
    issuer: lab,
    date: "2023",
    category: "AI & Data",
    desc: "Pemodelan data relasional, kueri SQL, serta perancangan dan pengelolaan basis data.",
  },
  {
    title: "Data Structures",
    issuer: lab,
    date: "2023",
    category: "AI & Data",
    desc: "Implementasi dan analisis struktur data untuk pemecahan masalah komputasi.",
  },
  {
    title: "Algorithm Strategy and Analysis",
    issuer: lab,
    date: "2023",
    category: "Pemrograman",
    desc: "Perancangan, implementasi, dan analisis strategi algoritma.",
  },
  {
    title: "Basic Command Line",
    issuer: lab,
    date: "2023",
    category: "Pemrograman",
    desc: "Navigasi direktori, pengelolaan berkas, dan dasar penulisan skrip shell.",
  },
  {
    title: "Mobile Computing Applications",
    issuer: lab,
    date: "2025",
    category: "Pemrograman",
    desc: "Pembuatan aplikasi seluler dengan React Native dan Expo.",
  },
  {
    title: "Cloud Computing and Web Server Operations",
    issuer: lab,
    date: "2024",
    category: "Jaringan",
    desc: "Penyiapan server virtual, konfigurasi NGINX, dan pembagian beban lalu lintas jaringan.",
  },
  {
    title: "Python for Multimedia Programming",
    issuer: lab,
    date: "2025",
    category: "Pemrograman",
    desc: "Pengembangan media visual interaktif dan alat pengolahan gambar dengan Python.",
  },
];
type Certificate = (typeof certificates)[number];
export function Gallery({ still }: { still: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const resumeAt = useRef(0);
  const [overflow, setOverflow] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);

  const [filter, choose] = useState("Semua");
  const matches = (doc: Certificate) =>
    filter === "Semua" || doc.category === filter;
  const visibleDocs = certificates.filter(matches);

  useEffect(() => {
    const el = track.current!;
    el.scrollLeft = 0;
    direction.current = 1;
    resumeAt.current = performance.now() + 850;
    const size = new ResizeObserver(() =>
      setOverflow(el.scrollWidth > el.clientWidth + 1),
    );
    const viewport = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    size.observe(el);
    viewport.observe(el);
    return () => {
      size.disconnect();
      viewport.disconnect();
    };
  }, [filter]);

  const rolling = !still && visible && overflow && !touching && !focused;
  useEffect(() => {
    if (!rolling) return;
    const el = track.current!;
    let last = performance.now(),
      frame = 0,
      position = el.scrollLeft;
    function step(now: number) {
      frame = requestAnimationFrame(step);
      const dt = Math.max(0, Math.min(80, now - last));
      last = now;
      if (now < resumeAt.current) return;
      // Retain subpixel motion while allowing native swipe and trackpad scrolling.
      const max = el.scrollWidth - el.clientWidth;
      if (Math.abs(position - el.scrollLeft) > 1) position = el.scrollLeft;
      // Slow down near each end and reverse without jumping back to the start.
      const edge = Math.max(0, Math.min(position, max - position));
      const speed = Math.min(1, 0.28 + edge / 90);
      position += direction.current * dt * 0.072 * speed;
      if (position >= max || position <= 0) {
        direction.current = position >= max ? -1 : 1;
        position = Math.max(0, Math.min(max, position));
        resumeAt.current = now + 1000;
      }
      el.scrollLeft = position;
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [rolling, filter]);

  return (
    <>
      <div className="filters" aria-label="Kategori sertifikat">
        {["Semua", ...new Set(certificates.map((doc) => doc.category))].map(
          (label) => (
            <button
              key={label}
              onClick={() => choose(label)}
              aria-pressed={label === filter}
            >
              {label}
              {label === "Semua" ? " (" + certificates.length + ")" : ""}
            </button>
          ),
        )}
      </div>
      <div
        className="certGrid"
        ref={track}
        role="region"
        aria-label="Sertifikat Dayang Aisyah"
        onTouchStart={() => {
          setTouching(true);
        }}
        onTouchEnd={() => {
          setTouching(false);
          resumeAt.current = performance.now() + 2300;
        }}
        onTouchCancel={() => setTouching(false)}
        onWheel={() => {
          resumeAt.current = performance.now() + 1900;
        }}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        {visibleDocs.map((doc, i) => (
          <article
            key={doc.title}
            className="panel cert"
            tabIndex={0}
            style={{ animationDelay: Math.min(i, 4) * 55 + "ms" }}
          >
            <div className="certMeta">
              <Award aria-hidden="true" />
              <span>{doc.category}</span>
              <time>{doc.date}</time>
            </div>
            <h3>{doc.title}</h3>
            <p>{doc.issuer}</p>
          </article>
        ))}
      </div>
    </>
  );
}
