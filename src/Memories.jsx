
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  X,
  Sparkles,
} from "lucide-react";

import "./Memories.css";

const memories = [
  {
    title: "Pretty in Pink",
    date: "A LITTLE SUNSHINE",
    caption:
      "A little pink, a little sunshine, and a whole lot of beauty. How do you manage to make even an ordinary picture look this special?",
    image: "/memory1.jpeg",
  },
  {
    title: "My Favourite Frame",
    date: "TWO HEARTS, ONE FRAME",
    caption:
      "Out of all the pictures in the world, the ones with you in them will always have a special place in my heart. This one is definitely staying forever.",
    image: "/memory2.jpeg",
  },
  {
    title: "Golden Girl",
    date: "BEAUTIFUL AS ALWAYS",
    caption:
      "That outfit, that smile, those eyes. I could look at this picture a hundred times and still find another reason to adore you.",
    image: "/memory3.jpeg",
  },
  {
    title: "That Smile!",
    date: "MY FAVOURITE SOUND",
    caption:
      "This is the kind of smile I wish I could capture a thousand times. Never let the world take away that beautiful laugh of yours.",
    image: "/memory4.jpeg",
  },
  {
    title: "Look at You!",
    date: "MY LITTLE STAR",
    caption:
      "All dressed up and looking absolutely lovely. I hope you always see yourself with the same admiration that I see you with.",
    image: "/memory5.jpeg",
  },
  {
    title: "My Favourite Us",
    date: "JUST YOU AND ME",
    caption:
      "And finally, us. Two people, one little universe, and so many more pictures and memories waiting to happen. Here's to everything ahead.",
    image: "/memory6.jpeg",
  },
];

export default function Memories({ onBack }) {
  const [selected, setSelected] = useState(null);

  const next = () => {
    setSelected((previous) => (previous + 1) % memories.length);
  };

  const previous = () => {
    setSelected(
      (previous) => (previous - 1 + memories.length) % memories.length
    );
  };

  return (
    <main className="memories-page">
      <button className="memories-back" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to our universe
      </button>

      <header className="memories-heading">
        <span className="memories-eyebrow">
          <Sparkles size={14} /> LITTLE PIECES OF FOREVER
        </span>

        <h1>
          Our <em>Memories.</em>
        </h1>

        <p>
          Six little frames, countless feelings.
          <br />
          And one person who makes every picture special.
        </p>
      </header>

      <section className="memories-grid">
        {memories.map((memory, index) => (
          <button
            className={`memory-card memory-card-${index + 1}`}
            key={memory.title}
            onClick={() => setSelected(index)}
          >
            <div className="memory-photo">
              <img src={memory.image} alt={memory.title} />

              <span className="memory-open">↗</span>
            </div>

            <div className="memory-info">
              <span>{memory.date}</span>
              <h2>{memory.title}</h2>
            </div>
          </button>
        ))}
      </section>

      <div className="memories-ending">
        <Heart size={22} />

        <p>
          My camera roll has pictures. My heart has memories. Most of them have you.
        </p>
      </div>

      {selected !== null && (
        <div
          className="memory-lightbox"
          onClick={() => setSelected(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close memory"
          >
            <X size={21} />
          </button>

          <button
            className="lightbox-arrow lightbox-left"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            aria-label="Previous memory"
          >
            <ArrowLeft />
          </button>

          <article
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-photo">
              <img
                src={memories[selected].image}
                alt={memories[selected].title}
              />
            </div>

            <span>{memories[selected].date}</span>

            <h2>{memories[selected].title}</h2>

            <p>{memories[selected].caption}</p>

            <small>
              {String(selected + 1).padStart(2, "0")} / 06
            </small>
          </article>

          <button
            className="lightbox-arrow lightbox-right"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next memory"
          >
            <ArrowRight />
          </button>
        </div>
      )}

      <footer className="memories-footer">
        MADE WITH LOVE, FOR YOU. ALWAYS. ♡
      </footer>
    </main>
  );
}
