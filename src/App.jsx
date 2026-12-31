
import { useState } from "react";
import {
  Sparkles,
  LockKeyhole,
} from "lucide-react";

import Home from "./pages/Home";
import WhatsAppWrapped from "./WhatsAppWrapped";
import LanguagesOfLove from "./LanguagesOfLove";
import OurStory from "./OurStory";
import Memories from "./Memories";
import Letter from "./Letter";
import Explore from "./Explore";

import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [wrongPassword, setWrongPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  const unlockUniverse = (event) => {
    event.preventDefault();

    if (password.trim().toLowerCase() === "12jan2025") {
      setUnlocked(true);
      setWrongPassword(false);
      setPassword("");
    } else {
      setWrongPassword(true);
      setPassword("");
    }
  };

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const goHome = () => navigate("home");

  if (!unlocked) {
    return (
      <section className="gate">
        <div className="gate-stars">✦ · ✧ · ✦ · ✧</div>

        <div className="gate-content">
          <span className="eyebrow">
            <Sparkles size={14} />
            A LITTLE WORLD, JUST FOR YOU
          </span>

          <div className="gate-symbol">
            <LockKeyhole size={48} strokeWidth={1} />
          </div>

          <h1>
            This universe has
            <br />
            <em>your name written in it.</em>
          </h1>

          <p>
            Before you enter, there's one little thing
            only you should know.
          </p>

          <form onSubmit={unlockUniverse}>
            <input
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setWrongPassword(false);
              }}
              placeholder="Enter our little secret"
              autoComplete="off"
              aria-label="Universe password"
              required
            />

            <button type="submit" className="primary-button">
              Enter our universe <span>↗</span>
            </button>
          </form>

          {wrongPassword && (
            <p className="wrong-password">
              Not quite. Try remembering our little secret ♡
            </p>
          )}

          <span className="gate-footer">
            SOME THINGS ARE MEANT JUST FOR US
          </span>
        </div>
      </section>
    );
  }

  if (currentPage === "home") {
    return <Home onNavigate={navigate} />;
  }

  if (currentPage === "wrapped") {
    return (
      <main className="experience-page">
        <WhatsAppWrapped />
      </main>
    );
  }

  if (currentPage === "story") {
    return <OurStory onBack={goHome} />;
  }

  if (currentPage === "languages") {
    return <LanguagesOfLove onBack={goHome} />;
  }

  if (currentPage === "memories") {
    return <Memories onBack={goHome} />;
  }

  if (currentPage === "letter") {
    return <Letter onBack={goHome} />;
  }

  if (currentPage === "explore") {
    return <Explore onBack={goHome} />;
  }

  return <Home onNavigate={navigate} />;
}

export default App;
