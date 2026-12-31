
import {
  Sparkles,
  Heart,
  MessageCircle,
  Images,
  Languages,
  Compass,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import "./Home.css";

const experiences = [
  {
    number: "01",
    title: "Our Story",
    description: "Every beginning has a story. Here's ours.",
    detail: "THE BEGINNING",
    icon: Heart,
    page: "story",
  },
  {
    number: "02",
    title: "WhatsApp Wrapped",
    description: "A little look at the millions of moments we shared.",
    detail: "499,536 MESSAGES",
    icon: MessageCircle,
    page: "wrapped",
  },
  {
    number: "03",
    title: "Our Memories",
    description: "Little moments that deserve to stay forever.",
    detail: "THE ARCHIVE",
    icon: Images,
    page: "memories",
  },
  {
    number: "04",
    title: "60 Languages",
    description: "One feeling, sixty different ways to say it.",
    detail: "WORDS OF LOVE",
    icon: Languages,
    page: "languages",
  },
  {
    number: "05",
    title: "Explore",
    description: "Little surprises, secret messages and a little magic.",
    detail: "THE HIDDEN CORNER",
    icon: Compass,
    page: "explore",
  },
  {
    number: "06",
    title: "A Letter For You",
    description: "Some words deserve their own little space.",
    detail: "FROM MY HEART",
    icon: Mail,
    page: "letter",
  },
];

export default function Home({ onNavigate }) {
  return (
    <div className="home-page">
      <nav className="home-nav">
        <a href="#home" className="home-brand">
          <span>✦</span> Our Little Universe
        </a>

        <span className="home-nav-note">
          A WORLD MADE FOR YOU
        </span>
      </nav>

      <header className="home-hero" id="home">
        <div className="home-orbit orbit-one" />
        <div className="home-orbit orbit-two" />

        <div className="home-hero-content">
          <span className="home-eyebrow">
            <Sparkles size={14} /> A LITTLE WORLD OF OUR OWN
          </span>

          <h1>
            Somewhere between
            <br />
            <em>hello</em> and everything...
          </h1>

          <p className="home-hero-gold">
            we created a universe.
          </p>

          <p className="home-hero-description">
            A collection of our conversations, memories,
            little secrets and all the things that make
            this universe ours.
          </p>

          <button
            className="home-discover-button"
            onClick={() =>
              document.getElementById("experiences")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Discover our universe <ArrowUpRight size={17} />
          </button>

          <div className="home-dedication">
            <Heart size={13} fill="currentColor" />
            Muhiyaddin × Iqra
          </div>
        </div>

        <div className="home-hero-bottom">
          <span>CREATED WITH A LITTLE TOO MUCH LOVE</span>
          <span>✧</span>
          <span>2025 — FOREVER</span>
        </div>
      </header>

      <section className="home-introduction" id="experiences">
        <span className="home-eyebrow">
          YOUR LITTLE WORLD AWAITS
        </span>

        <h2>
          Six little doors.
          <br />
          <em>One universe.</em>
        </h2>

        <p>
          Take your time. Open any door. There's something
          special waiting on the other side of each one.
        </p>
      </section>

      <section className="experience-grid">
        {experiences.map((item) => {
          const Icon = item.icon;

          return (
            <button
              className="experience-card"
              key={item.number}
              onClick={() => onNavigate(item.page)}
            >
              <div className="experience-card-top">
                <span>{item.number} / 06</span>
                <ArrowUpRight size={20} />
              </div>

              <div className="experience-icon">
                <Icon size={25} strokeWidth={1.3} />
              </div>

              <span className="experience-detail">
                {item.detail}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="experience-enter">
                OPEN THIS CHAPTER ↗
              </span>
            </button>
          );
        })}
      </section>

      <section className="home-closing">
        <span>✦</span>

        <h2>
          No matter which door you open,
          <br />
          <em>you'll always find a little piece of us.</em>
        </h2>

        <p>With love, always.</p>
      </section>

      <footer className="home-footer">
        <div className="home-footer-brand">
          <span>✦</span>
          OUR LITTLE UNIVERSE
          <span>✦</span>
        </div>

        <p>Made with love, for my favourite person.</p>

        <div className="home-footer-divider" />

        <div className="home-footer-bottom">
          <span>© 2027 OUR LITTLE UNIVERSE</span>
          <span>MUHIYADDIN × IQRA</span>
          <span>ALL HEARTS RESERVED ♡</span>
        </div>
      </footer>
    </div>
  );
}
