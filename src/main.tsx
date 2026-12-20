import pajo from "./smpn1-pajo.jpg";
import { Network, ChartNoAxesCombined, GraduationCap } from "lucide-react";
import unismuh from "./unismuh.png";
import dompu from "./smkn1-dompu.png";
import { Gallery, certificates } from "./Gallery";
import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Menu,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Intro, Contours, NightSky, Lanyard, Type } from "./Effects";

import { Logos } from "./Logos";
import { Music, sound } from "./Music";
import { featured, credentials, roles, studies, expertise } from "./data";
import photo from "./dayang.png";
import "./style.css";

function ResearchCover({ study }: { study: (typeof studies)[number] }) {
  const cnn = study === studies[0];
  return (
    <a
      className={"researchCover " + (cnn ? "cnnCover" : "shapCover")}
      href={study.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={study.action + " — " + study.title}
    >
      <div className="researchLabel">
        <small>{cnn ? "BUSITI  ·  2026" : "ICIC  ·  2026"}</small>
        <strong>{cnn ? "CNN" : "SHAP"}</strong>
        <span>{cnn ? "Computer Vision" : "Explainable AI"}</span>
      </div>
      <span className="researchSymbol" aria-hidden="true">
        {cnn ? <Network /> : <ChartNoAxesCombined />}
      </span>
      <span className="researchType">
        {cnn ? "Artikel jurnal" : "Makalah konferensi"} <ArrowUpRight />
      </span>
    </a>
  );
}

const pages = ["Home", "About", "Education", "Portfolio"];
const tabs = ["Projects", "Certificates", "Achievements", "Tech Stack"];
const symbols = [Code2, Award, Trophy, Cpu];
const projects = [...featured, ...studies];
const highlights = [
  ["Penulis pertama", "BUSITI · SINTA 2", studies[0].paper],
  [
    "Pemakalah internasional",
    "ICIC-APTIKOM · IEEE Indonesia Section",
    studies[1].paper,
  ],
];
const education = [
  [
    "Universitas Muhammadiyah Makassar",
    "Sarjana Informatika, S.Kom.",
    "2022–2026",
    unismuh,
  ],
  ["SMKN 1 Dompu", "Tata Boga", "2019–2022", dompu],
  ["SMPN 1 Pajo", "Sekolah Menengah Pertama", "2016–2019", pajo],
];
function Header() {
  const [active, mark] = useState("Home"),
    [open, show] = useState(false),
    [audio, toggle] = useState(true);
  useEffect(() => {
    const sync = () => {
      let here = "Home";
      for (const id of pages)
        if (
          document
            .getElementById(id === "Portfolio" ? "Portofolio" : id)!
            .getBoundingClientRect().top <
          innerHeight * 0.3
        )
          here = id;
      mark(here);
    };
    const click = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("header")) show(false);
      if (audio && (e.target as HTMLElement).closest("button:not(.audio),a"))
        try {
          sound();
        } catch {}
    };
    sync();
    window.addEventListener("scroll", sync);
    window.addEventListener("click", click);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("click", click);
    };
  }, [audio]);
  return (
    <header>
      <a className="brand" href="#Home" onClick={() => show(false)}>
        DayangAI<span>.</span>
      </a>
      <nav className={open ? "open" : ""}>
        <span
          aria-hidden="true"
          className="slide"
          style={{ translate: pages.indexOf(active) * 100 + "% 0" }}
        />
        {pages.map((id) => (
          <a
            key={id}
            href={"#" + (id === "Portfolio" ? "Portofolio" : id)}
            className={active === id ? "current" : ""}
            onClick={() => show(false)}
          >
            {id}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button
          className="audio"
          aria-label={audio ? "Matikan suara" : "Nyalakan suara"}
          aria-pressed={audio}
          onClick={() => {
            toggle(!audio);
            if (!audio)
              try {
                sound();
              } catch {}
          }}
        >
          {audio ? <Volume2 /> : <VolumeX />}
        </button>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => show(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero({
  select,
  ready,
  still,
}: {
  select: (i: number) => void;
  ready: boolean;
  still: boolean;
}) {
  return (
    <section id="Home">
      <div className="hero">
        <Lanyard />
        <div className="copy">
          <h1>
            <span>Welcome to</span>
            <br />
            My Portfolio
          </h1>
          <Type ready={ready} paused={still} />
          <p>
            Halo, saya Dayang Aisyah, lulusan Informatika dari Universitas
            Muhammadiyah Makassar. Saya meneliti bagaimana komputer mengenali
            aksara Bima dan bagaimana kita bisa memahami prediksi AI. Di sini
            saya berbagi hasil riset, pengalaman mendampingi praktikum, dan
            teknologi yang saya gunakan untuk mengembangkan aplikasi.
          </p>
          <div className="actions">
            <a href="#Portofolio" className="primary" onClick={() => select(0)}>
              Lihat Projek <ArrowRight />
            </a>
            <a className="secondary" href="#Keahlian" onClick={() => select(3)}>
              Tech Stack <Braces />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [focus, set] = useState(false);
  return (
    <section id="About" className="wrap">
      <h2>About Me</h2>
      <div className="bio">
        <div className="hello">
          <h3>
            <span>Hi, I'm</span>
            <br />
            Dayang
            <br />
            Aisyah
          </h3>
          <a className="primary" href="#Education">
            <GraduationCap /> Pendidikan
          </a>
        </div>
        <button
          className={"portrait " + (focus ? "lit" : "")}
          aria-label="Ubah efek potret Dayang"
          aria-pressed={focus}
          onClick={() => set(!focus)}
          onPointerMove={(e) => {
            let r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--pos",
              e.clientX -
                r.x +
                r.width * 0.59 +
                "px " +
                (e.clientY - r.y + r.height * 0.14) +
                "px",
            );
          }}
        >
          <span className="orbit" />
          <span className="orbit alt" />
          <img src={photo} alt="Dayang Aisyah" />
          <img className="tint" src={photo} alt="" />
        </button>
        <div className="bioText">
          <p>
            Saya berasal dari <strong>Dompu, Nusa Tenggara Barat</strong>.
            Ketertarikan saya pada aksara Bima membawa saya ke riset pengenalan
            karakter dengan jaringan saraf ringan dan optimasi Bayesian.
          </p>
          <p>
            Selama dua tahun sebagai asisten laboratorium, saya mendampingi
            praktikum AI dan algoritma pemrograman. Saya juga pernah magang di
            Bidang Persandian Pemerintah Provinsi Sulawesi Selatan.
          </p>
          <a className="secondary" href="#Portofolio">
            <Code2 /> Lihat Projek <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectArt({ i }: { i: number }) {
  return i === 0 ? (
    <div className="miniSite">
      <div>
        <span>✳ LASMATA</span>
        <span>DESA TEMBALAE</span>
      </div>
      <strong>
        Sampaikan Aspirasi Anda untuk <em>Desa Tembalae</em>
      </strong>
      <small>Kirim Aspirasi ↗</small>
    </div>
  ) : (
    <>
      <div className="wallet">
        <b>Cola</b>
        <div>
          COLA Cash <br />
          <b>Rp ••••••</b>
          <div>＋　↗　↓　⌁</div>
        </div>
        <div>Transfer　 Invest　 Inbox</div>
        <div>
          <b>Top Up</b>
          <br />
          Pilih metode　→
        </div>
      </div>
      <strong>COLA</strong>
      <span>NEW MEDIA &nbsp; / &nbsp; FIGMA</span>
    </>
  );
}

const previews = [
  [
    <span className="folderSymbol">
      <Network />
    </span>,
    <span className="showcase cola">
      <ProjectArt i={1} />
    </span>,
    <span className="showcase desa">
      <ProjectArt i={0} />
    </span>,
  ],
  [
    <span className="folderSymbol">
      <Award />
    </span>,
    <span className="folderSymbol">
      <GraduationCap />
    </span>,
    <span className="folderSymbol">
      <Trophy />
    </span>,
  ],
  [
    <span className="folderSymbol">
      <Network />
    </span>,
    <span className="folderSymbol">
      <ChartNoAxesCombined />
    </span>,
  ],
];

function Experience({ select }: { select: (i: number) => void }) {
  const [opened, open] = useState(-1);
  return (
    <section id="Education" className="wrap experience">
      <div className="columns">
        {[
          education,
          roles.map(([name, area, org, date]) => [name, org, date, area]),
        ].map((group, i) => (
          <div key={i}>
            <h3>{i ? "Experience" : "Education"}</h3>
            {group.map(([title, org, date, extra]) => (
              <article key={title} className="job panel">
                {i ? (
                  <span>
                    <BriefcaseBusiness />
                  </span>
                ) : (
                  <span className="schoolBadge">
                    <img
                      src={extra}
                      className={extra === pajo ? "pajoCrest" : undefined}
                      alt={"Logo " + title}
                      width="54"
                      height="54"
                    />
                  </span>
                )}
                <div>
                  <h4>{title}</h4>
                  <p>{org}</p>
                  {i === 1 && extra && <small>{extra}</small>}
                </div>
                {date && <time>{date}</time>}
              </article>
            ))}
          </div>
        ))}
      </div>
      <div className="folders">
        {previews.map((list, i) => {
          const Icon = symbols[i];
          return (
            <div
              key={i}
              className={"folder " + (opened === i ? "expanded" : "")}
            >
              <button
                onClick={() => open(opened === i ? -1 : i)}
                aria-expanded={opened === i}
              >
                <span className="files" aria-hidden="true">
                  {list.map((item, k) => (
                    <span className="folderItem" key={k}>
                      {item}
                    </span>
                  ))}
                  <b>
                    <Icon strokeWidth={1.55} />
                  </b>
                </span>
                {tabs[i]}
                <strong>
                  {[projects.length, certificates.length, highlights.length][i]}
                </strong>
              </button>
              <a href="#Portofolio" onClick={() => select(i)}>
                Lihat {tabs[i]} <ArrowUpRight />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Portfolio({
  still,
  tab,
  select,
}: {
  still: boolean;
  tab: number;
  select: (i: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [detailIndex, setDetailIndex] = useState(-1);
  const list = [
    ...featured.map((item) => [item.title, item.summary, item.detail]),
    ...studies.map((s) => [
      s.title,
      s.description,
      s.venue,
      s.role,
      s.paper,
      s.tags.join(" • "),
    ]),
  ];
  const rows = [list, [], highlights][tab] || [];
  const links = tab === 2 ? studies : projects;
  const detail = rows[detailIndex] ?? [];
  const current = links[detailIndex];
  return (
    <section className="wrap portfolio" id="Portofolio">
      <span id="Certificates" className="anchor" />
      <span id="Achievements" className="anchor" />
      <h2>Portfolio</h2>
      <div className="tabs">
        {tabs.map((name, i) => {
          const Icon = symbols[i];
          return (
            <button
              key={name}
              aria-pressed={tab === i}
              onClick={() => select(i)}
            >
              <Icon />
              {name}
            </button>
          );
        })}
      </div>
      <div className="switcher" key={tab}>
        {tab === 1 ? (
          <Gallery still={still} />
        ) : tab === 3 ? (
          <Logos still={still} />
        ) : (
          <div className="projects">
            {rows.map((row, i) => (
              <article
                key={row[0]}
                className="project panel"
                style={{ animationDelay: i * 65 + "ms" }}
              >
                {tab === 0 && i < featured.length ? (
                  <a
                    className={"showcase " + (i === 0 ? "desa" : "cola")}
                    href={links[i].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={links[i].action + " — " + row[0]}
                  >
                    <ProjectArt i={i} />
                  </a>
                ) : (
                  <ResearchCover
                    study={studies[tab === 0 ? i - featured.length : i]}
                  />
                )}
                <h3>{row[0]}</h3>
                <p>{row[1]}</p>
                <div className="projectLinks">
                  <a
                    href={links[i].url}
                    className="primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {links[i].action}
                    <ArrowUpRight />
                  </a>
                  <button
                    className="secondary"
                    onClick={() => {
                      setDetailIndex(i);
                      dialog.current?.showModal();
                    }}
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <dialog
        ref={dialog}
        aria-label="Detail portofolio"
        onClick={(e) => {
          if (e.currentTarget === e.target) dialog.current?.close();
        }}
      >
        <div>
          <button aria-label="Tutup" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          <small>{tabs[tab]}</small>
          <h3>{detail[0]}</h3>
          {detail.slice(1).map((x) => (
            <p key={x}>{x}</p>
          ))}
          {current === studies[0] && (
            <p className="creditLine">
              Artikel oleh{" "}
              <a
                href={studies[0].url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Aisyah dkk., BUSITI 7(2), 2026
              </a>{" "}
              ·{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY-SA 4.0
              </a>
            </p>
          )}
          {current && (
            <a
              className="primary"
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {current.action}
              <ArrowUpRight />
            </a>
          )}
        </div>
      </dialog>

      <div className="printOnly">
        {[
          ...list,
          ...certificates.map((c) =>
            [c.title, c.issuer, c.date].filter(Boolean),
          ),
          ...credentials,
          ...expertise,
        ].map((row) => (
          <p key={row[0]}>{row.join(" · ")}</p>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [ready, setReady] = useState(false);
  const still = new URLSearchParams(location.search).get("motion") === "off";
  document.documentElement.classList.toggle("quiet", still);

  const [tab, select] = useState(
    location.hash === "#Certificates"
      ? 1
      : location.hash === "#Achievements"
        ? 2
        : location.hash === "#Keahlian"
          ? 3
          : 0,
  );
  useEffect(() => {
    const route = () => {
      let hash = location.hash.slice(1);
      if (hash === "Keahlian") select(3);
      if (hash === "Certificates") select(1);
      if (hash === "Achievements") select(2);
      const target =
        (
          {
            Beranda: "Home",
            Certificates: "Portofolio",
            Achievements: "Portofolio",
            Keahlian: "Portofolio",
            Riset: "Portofolio",
            Pengalaman: "About",
          } as Record<string, string>
        )[hash] || hash;
      if (target)
        document
          .getElementById(target)
          ?.scrollIntoView({ behavior: "instant" });
    };
    function directLink() {
      if (
        ["#Certificates", "#Achievements", "#Keahlian"].includes(location.hash)
      )
        route();
    }
    route();
    window.addEventListener("hashchange", directLink);
    const anchor = location.hash;
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive && anchor === location.hash) directLink();
    });
    const observer = new IntersectionObserver(
      (list) =>
        list.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("arrive");
            observer.unobserve(x.target);
          }
        }),
      { rootMargin: "0px 0px -5%" },
    );
    document
      .querySelectorAll(".wrap>h2,.bio>*,.job,.folder,.musicgrid")
      .forEach((e) => observer.observe(e));
    function mouse(e: PointerEvent) {
      const el = (e.target as Element).closest<HTMLElement>(".panel");
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--spot",
          e.clientX - r.left + "px " + (e.clientY - r.top) + "px",
        );
      }
    }
    document.addEventListener("pointermove", mouse);
    return () => {
      alive = false;
      window.removeEventListener("hashchange", directLink);
      observer.disconnect();
      document.removeEventListener("pointermove", mouse);
    };
  }, []);
  return (
    <>
      <Intro onReady={setReady} />
      <NightSky key={"bg" + still} />
      <Contours key={"lines" + still} />
      <Header />
      <main>
        <Hero
          key={"hero" + still}
          select={select}
          ready={ready}
          still={still}
        />
        <About />
        <Experience select={select} />
        <Music />
        <Portfolio still={still} tab={tab} select={select} />
      </main>
      <footer>
        <div className="wrap">
          <div>
            <strong>Dayang Aisyah</strong>
            <p>Informatika · Dompu, Indonesia</p>
          </div>
          <div>
            {pages.map((id) => (
              <a key={id} href={"#" + (id === "Portfolio" ? "Portofolio" : id)}>
                {id}
              </a>
            ))}
          </div>

          <a href="#Home">
            Kembali ke Atas <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
