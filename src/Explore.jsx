
import { useState } from "react";
import {
  ArrowLeft,
  Sparkles,
  Heart,
  Star,
  Gift,
  MoonStar,
  RefreshCw,
  LockKeyhole,
} from "lucide-react";
import "./Explore.css";

const reasons = [
  "The way you make ordinary moments feel special.",
  "Your smile. It genuinely makes everything better.",
  "The little things you do without even realising.",
  "Your beautiful heart and the kindness you carry.",
  "The way you can make me laugh on the most random days.",
  "Your eyes. I could get lost in them forever.",
  "The way you are unapologetically yourself.",
  "Because even on difficult days, you are still you.",
  "The little expressions that I have grown to adore.",
  "Simply because you exist. And that is enough.",
];

const messages = [
  "If today feels a little heavy, remember that you don't have to figure everything out at once. Take a breath. You're doing better than you think. ❤️",
  "I hope you never forget how precious you are. The world is genuinely more beautiful with you in it.",
  "A little reminder: you deserve the same love, patience and kindness that you so effortlessly give to others.",
  "If I could wish one thing for you, it would be a life filled with reasons to smile.",
  "Somewhere in this very big universe, there's someone who is endlessly grateful that you exist. Hint: it's me.",
];

const fortunes = [
  "A beautiful chapter is waiting to find you.",
  "Something you've been wishing for is getting closer.",
  "You will have more reasons to smile than you expect.",
  "A little happiness is on its way. Be ready for it.",
  "The best memories are still waiting to happen.",
];

function Explore({ onBack }) {
  const [reasonIndex, setReasonIndex] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [fortune, setFortune] = useState("");
  const [secretOpen, setSecretOpen] = useState(false);

  const nextReason = () => {
    setReasonIndex((prev) => (prev + 1) % reasons.length);
  };

  const nextMessage = () => {
    setMessageIndex((prev) => (prev + 1) % messages.length);
  };

  const revealFortune = () => {
    const next = fortunes[Math.floor(Math.random() * fortunes.length)];
    setFortune(next);
  };

  return (
    <main className="explore-page">
      <button className="explore-back" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to our universe
      </button>

      <header className="explore-header">
        <span className="explore-eyebrow">
          <Sparkles size={14} />
          A LITTLE WORLD OF SURPRISES
        </span>

        <h1>
          A little more
          <br />
          <em>of us.</em>
        </h1>

        <p>
          You've explored a little of our universe.
          <br />
          But there are still some things waiting for you.
        </p>

        <div className="explore-stars">✦　✧　♡　✧　✦</div>
      </header>

      <section className="explore-grid">
        <article className="explore-card reason-card">
          <div className="explore-card-top">
            <span className="explore-card-icon">
              <Heart size={21} />
            </span>
            <span className="explore-card-number">01 / A LITTLE REMINDER</span>
          </div>

          <h2>Reasons I adore you</h2>
          <p className="explore-card-intro">
            A few reasons from an endless list.
          </p>

          <div className="explore-reveal">
            <span>REASON {reasonIndex + 1}</span>
            <p>{reasons[reasonIndex]}</p>
          </div>

          <button className="explore-action" onClick={nextReason}>
            Another reason <RefreshCw size={15} />
          </button>
        </article>

        <article className="explore-card message-card">
          <div className="explore-card-top">
            <span className="explore-card-icon">
              <MoonStar size={21} />
            </span>
            <span className="explore-card-number">02 / JUST FOR YOU</span>
          </div>

          <h2>For whenever you need it</h2>
          <p className="explore-card-intro">
            Little words for little moments.
          </p>

          <div className="explore-reveal message-reveal">
            <span>A MESSAGE FROM ME ♡</span>
            <p>{messages[messageIndex]}</p>
          </div>

          <button className="explore-action" onClick={nextMessage}>
            Read another <Heart size={15} />
          </button>
        </article>

        <article className="explore-card fortune-card">
          <div className="explore-card-top">
            <span className="explore-card-icon">
              <Star size={21} />
            </span>
            <span className="explore-card-number">03 / A LITTLE MAGIC</span>
          </div>

          <h2>Your little universe prediction</h2>
          <p className="explore-card-intro">
            Close your eyes, make a wish, and see what the universe says.
          </p>

          <div className="fortune-reveal">
            {fortune ? (
              <>
                <Sparkles size={25} />
                <p>{fortune}</p>
              </>
            ) : (
              <>
                <MoonStar size={34} />
                <span>YOUR LITTLE SURPRISE IS WAITING</span>
              </>
            )}
          </div>

          <button className="explore-action" onClick={revealFortune}>
            {fortune ? "Try another wish" : "Reveal my surprise"}
            <Sparkles size={15} />
          </button>
        </article>

        <article className="explore-card secret-card">
          <div className="explore-card-top">
            <span className="explore-card-icon">
              <Gift size={21} />
            </span>
            <span className="explore-card-number">04 / SOMETHING SECRET</span>
          </div>

          <h2>There's something for you</h2>
          <p className="explore-card-intro">
            Not everything in this universe is revealed at first glance.
          </p>

          <div className={`secret-reveal ${secretOpen ? "is-open" : ""}`}>
            {secretOpen ? (
              <>
                <Heart size={27} />
                <p>
                  If I had to choose one little corner of this entire universe
                  to stay in forever, I'd choose the one where I get to be
                  with you.
                </p>
                <span>ALWAYS YOU. ❤️</span>
              </>
            ) : (
              <>
                <LockKeyhole size={32} />
                <span>ONE LITTLE SECRET IS LOCKED AWAY</span>
              </>
            )}
          </div>

          <button
            className="explore-action"
            onClick={() => setSecretOpen((prev) => !prev)}
          >
            {secretOpen ? "Keep it a secret" : "Unlock your surprise"}
            <Heart size={15} />
          </button>
        </article>
      </section>

      <footer className="explore-footer">
        <span>✦</span>
        <p>There is always a little more love to discover.</p>
        <span>♡</span>
      </footer>
    </main>
  );
}

export default Explore;
