
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
  Stars,
} from "lucide-react";
import "./OurStory.css";

const chapters = [
  {
    number: "01",
    title: "The Beginning",
    subtitle: "Every universe begins somewhere.",
    text: "Somewhere between a hello and a conversation, something beautiful began. We didn't know what the future had planned. We just kept talking, and somehow, that became one of the loveliest parts of life.",
    quote: "Every beautiful story has a first page.",
    symbol: "✧",
  },
  {
    number: "02",
    title: "The Little Things",
    subtitle: "It's always the little things.",
    text: "The random conversations, the silly jokes, the unexpected smiles, the little updates about ordinary days. Things that might seem small to the rest of the world became some of the moments worth holding onto.",
    quote: "It's the little things that mean everything.",
    symbol: "♡",
  },
  {
    number: "03",
    title: "Our Own Language",
    subtitle: "A world only we understand.",
    text: "Somewhere along the way, we created our own little world. Our words, our jokes, our habits, our endless conversations. A language that doesn't always make sense to anyone else, but makes perfect sense to us.",
    quote: "Some connections need no translation.",
    symbol: "✦",
  },
  {
    number: "04",
    title: "A Thousand Moments",
    subtitle: "More memories than words can hold.",
    text: "Not every moment needs to be extraordinary to be unforgettable. Sometimes it's just being there, sharing a laugh, checking in, or making an ordinary day feel a little less ordinary.",
    quote: "A thousand little moments. One special person.",
    symbol: "☾",
  },
  {
    number: "05",
    title: "And Still...",
    subtitle: "My favourite part is that it's you.",
    text: "If there's one thing I hope never changes, it's the happiness of having you in my little universe. Through all the days, the laughter, the chaos and everything in between, you will always have a special place here.",
    quote: "Some people become a favourite part of life.",
    symbol: "♥",
  },
];

export default function OurStory({ onBack }) {
  const [chapter, setChapter] = useState(-1);

  const nextChapter = () => {
    setChapter((previous) =>
      Math.min(previous + 1, chapters.length - 1)
    );
  };

  const previousChapter = () => {
    setChapter((previous) => Math.max(previous - 1, -1));
  };

  const current = chapters[chapter];

  return (
    <main className="our-story">
      <button className="story-back" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to our universe
      </button>

      <div className="story-stars">✧ · ✦ · ✧ · ✦ · ✧</div>

      {chapter === -1 && (
        <section className="story-opening">
          <span className="story-eyebrow">
            <Sparkles size={14} /> A LITTLE CHAPTER OF FOREVER
          </span>

          <div className="story-opening-heart">
            <Heart size={54} strokeWidth={1} />
          </div>

          <h1>
            Every story has
            <br />
            <em>a little magic.</em>
          </h1>

          <p>
            Somewhere in this big universe,
            <br />
            ours became something special.
          </p>

          <button className="story-start" onClick={nextChapter}>
            Let's turn the page <ArrowRight size={17} />
          </button>

          <span className="story-bottom-note">
            OUR STORY · WRITTEN IN LITTLE MOMENTS
          </span>
        </section>
      )}

      {chapter >= 0 && chapter < chapters.length && (
        <section className="story-chapter" key={chapter}>
          <span className="story-eyebrow">
            CHAPTER {current.number} · OUR LITTLE UNIVERSE
          </span>

          <div className="story-chapter-symbol">
            {current.symbol}
          </div>

          <h1>{current.title}</h1>

          <h2>{current.subtitle}</h2>

          <div className="story-divider">
            <span />
            <Heart size={14} />
            <span />
          </div>

          <p className="story-text">{current.text}</p>

          <blockquote>{current.quote}</blockquote>

          <div className="story-navigation">
            <button onClick={previousChapter}>
              <ArrowLeft size={16} /> Previous
            </button>

            {chapter < chapters.length - 1 ? (
              <button onClick={nextChapter}>
                Next chapter <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={() => setChapter(chapters.length)}>
                One last thing <Heart size={16} />
              </button>
            )}
          </div>

          <div className="story-progress">
            {chapters.map((item, index) => (
              <button
                key={item.number}
                onClick={() => setChapter(index)}
                className={
                  index <= chapter
                    ? "story-dot active"
                    : "story-dot"
                }
                aria-label={`Go to chapter ${item.number}`}
              />
            ))}
          </div>

          <span className="story-page-count">
            {current.number} / 05
          </span>
        </section>
      )}

      {chapter === chapters.length && (
        <section className="story-final" key="final">
          <div className="story-final-icon">
            <Stars size={32} strokeWidth={1} />
          </div>

          <span className="story-eyebrow">
            AND THIS IS NOT THE END
          </span>

          <h1>
            To more memories,
            <br />
            <em>more laughter,</em>
            <br />
            and more us.
          </h1>

          <p>
            This little universe holds so many things,
            but one of its most beautiful parts
            will always be you.
          </p>

          <div className="story-final-heart">♡</div>

          <strong>With all my love, always.</strong>

          <button
            className="story-start"
            onClick={() => setChapter(-1)}
          >
            Read our story again <Heart size={16} />
          </button>
        </section>
      )}

      <footer className="story-footer">
        SOME STORIES ARE TOO SPECIAL TO END.
      </footer>
    </main>
  );
}
