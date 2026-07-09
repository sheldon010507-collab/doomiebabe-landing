"use client";

import {
  type CSSProperties,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";

const videoSrc =
  "https://player.vimeo.com/progressive_redirect/download/1175890468/rendition/1080p/buccellati_reel_01%20%281080p%29.mp4?loc=external&signature=092dd882e225030d5a9ffcb86f312b4cd86b5251dbbe3116cc07fcd6af5b00c8";

const menuProjects = [
  {
    number: "01",
    client: "Maison Margiela",
    title: "A Tabi Film",
    image: "/images/mosaico/menu-01-tabi.jpg",
  },
  {
    number: "02",
    client: "Webuild",
    title: "The Power Of Work",
    image: "/images/mosaico/menu-02-webuild.jpg",
  },
  {
    number: "03",
    client: "Juventus - Artissima",
    title: "Il Tappeto Verde",
    image: "/images/mosaico/menu-03-juventus.jpg",
  },
  {
    number: "04",
    client: "Valentino",
    title: "Dans Valentino Le Pavillon Des Folies",
    image: "/images/mosaico/menu-04-valentino.jpg",
  },
  {
    number: "05",
    client: "Saint Laurent",
    title: "Women's Summer 24",
    image: "/images/mosaico/menu-05-ysl.jpg",
  },
  {
    number: "06",
    client: "Buccellati",
    title: "Mosaico",
    image: "/images/mosaico/menu-06-mosaico.jpg",
  },
  {
    number: "07",
    client: "Gucci",
    title: "Make The Strange Beautiful",
    image: "/images/mosaico/menu-07-gucci-strange.jpg",
  },
  {
    number: "08",
    client: "Gucci",
    title: "Maison De L'Amour",
    image: "/images/mosaico/menu-08-gucci-amour.jpg",
  },
  {
    number: "09",
    client: "Gucci",
    title: "Notes On Gucci",
    image: "/images/mosaico/menu-09-gucci-notes.jpg",
  },
  {
    number: "10",
    client: "The New York Times",
    title: "The Sounds Of Massimo Bottura's Lasagna",
    image: "/images/mosaico/menu-10-bottura.jpg",
  },
  {
    number: "11",
    client: "Masseto",
    title: "The Aura Of Masseto",
    image: "/images/mosaico/menu-11-masseto.jpg",
  },
];

const credits = [
  ["DIRECTOR", "Yuri Ancarani"],
  ["PRODUCTION", "Dugong Films"],
  ["ASSISTANT DIRECTOR", "Virginia Garra"],
  ["COMPOSITING", "Thomas Pilani"],
  ["COLOR", "Augustus Color Srl"],
];

const logoFrameCount = 26;

function NavText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`nav-text ${className}`}>{children}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [logoFrame, setLogoFrame] = useState(0);
  const [footerReveal, setFooterReveal] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frameRequest = 0;

    const updateLogoFrame = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const nextFrame = Math.min(
        logoFrameCount - 1,
        Math.max(0, Math.round(progress * (logoFrameCount - 1))),
      );
      const footer = footerRef.current;

      setLogoFrame(nextFrame);
      if (footer) {
        const rect = footer.getBoundingClientRect();
        const revealProgress = Math.min(
          1,
          Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.65)),
        );
        setFooterReveal(revealProgress * revealProgress);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frameRequest);
      frameRequest = requestAnimationFrame(updateLogoFrame);
    };

    updateLogoFrame();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameRequest);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const playVideo = () => {
    void videoRef.current?.play();
  };

  return (
    <main className="mosaico-page">
      <header className="site-nav" aria-label="Primary navigation">
        <a className="nav-link nav-left" href="mailto:info@ilcapoproduction.com">
          <NavText>Contacts</NavText>
        </a>

        <Link className="logo-link" href="/" aria-label="Il Capo Production home">
          <span
            className="logo-mask"
            style={{ "--logo-frame": logoFrame } as CSSProperties}
          />
        </Link>

        <button
          className="nav-link nav-right"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <NavText>{menuOpen ? "Close" : "Menu"}</NavText>
        </button>
      </header>

      <section className={`hero ${infoOpen ? "is-info-open" : ""}`}>
        <img
          className="hero-poster"
          src="/images/mosaico/buccellati-hero.jpg"
          alt=""
        />
        <video
          ref={videoRef}
          className="hero-video"
          src={videoSrc}
          poster="/images/mosaico/buccellati-hero.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero-shade" />

        <div className="hero-copy" aria-label="Project title">
          <p className="hero-kicker">Buccellati</p>
          <h1>Mosaico</h1>
          <p className="hero-subtitle">Bren Heritage Film</p>
          <button className="play-button" type="button" onClick={playVideo}>
            Play
          </button>
        </div>

        {infoOpen ? (
          <div className="credits-panel" aria-label="Project credits">
            {credits.map(([role, name]) => (
              <span className="credit" key={role}>
                <span className="credit-role">{role}</span>
                <span className="credit-name">{name}</span>
              </span>
            ))}
          </div>
        ) : null}

        <button
          className="info-button"
          type="button"
          onClick={() => setInfoOpen((open) => !open)}
        >
          <NavText>{infoOpen ? "Close" : "Info"}</NavText>
        </button>
      </section>

      <Footer reveal={footerReveal} footerRef={footerRef} />

      {menuOpen ? <MenuOverlay onClose={() => setMenuOpen(false)} /> : null}
    </main>
  );
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  return (
    <aside className="menu-overlay" aria-label="Project menu">
      <div className="menu-top">
        <a href="mailto:info@ilcapoproduction.com">
          <NavText>Contacts</NavText>
        </a>
        <button type="button" onClick={onClose}>
          <NavText>Close</NavText>
        </button>
      </div>

      <div className="menu-wordmark" aria-hidden="true">
        ILCAPO
      </div>

      <div className="project-list">
        {menuProjects.map((project, index) => (
          <a
            className="project-row"
            href="#"
            key={project.number}
            style={{ "--row-index": index } as CSSProperties}
          >
            <span className="project-number">{project.number}</span>
            <span className="project-image-wrap">
              <img src={project.image} alt={project.title} />
            </span>
            <span className="project-meta">
              <span>{project.client}</span>
              <strong>{project.title}</strong>
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}

function Footer({
  reveal,
  footerRef,
}: {
  reveal: number;
  footerRef: RefObject<HTMLElement | null>;
}) {
  return (
    <footer
      ref={footerRef}
      className="contact-footer"
      style={{ "--footer-reveal": reveal } as CSSProperties}
    >
      <div className="footer-top reveal-on-scroll">
        <div>
          <p>Contacts</p>
          <a href="mailto:info@ilcapoproduction.com">info@ilcapoproduction.com</a>
        </div>
        <div>
          <p>Follow</p>
          <a
            href="https://www.instagram.com/ilcapo_production/"
            target="_blank"
            rel="noreferrer"
          >
            @ilcapo_production
          </a>
        </div>
      </div>

      <div className="footer-wordmark reveal-on-scroll" aria-hidden="true">
        ILCAPO
      </div>

      <div className="footer-bottom reveal-on-scroll">
        <span>©2026 - P.IVA 02793910395</span>
        <a href="https://auge-xp.com/" target="_blank" rel="noreferrer">
          Credits
        </a>
      </div>
    </footer>
  );
}
