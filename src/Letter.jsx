
import { useState } from "react";
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Mail,
} from "lucide-react";
import "./Letter.css";

export default function Letter({ onBack }) {
  const [opened, setOpened] = useState(false);

  return (
    <main className="letter-experience">

      <button className="letter-back" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to our universe
      </button>

      {!opened ? (
        <section className="envelope-screen">

          <span className="letter-eyebrow">
            <Sparkles size={14} />
            SOMETHING FROM MY HEART
          </span>

          <h1>
            A little something
            <br />
            <em>for you, Iqra.</em>
          </h1>

          <p className="envelope-intro">
            Some feelings deserve more than a message.
            <br />
            I wrote these words just for you.
          </p>

          <div
            className="envelope-wrapper"
            onClick={() => setOpened(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                setOpened(true);
              }
            }}
            aria-label="Open your letter"
          >
            <div className="envelope">
              <div className="envelope-back" />

              <div className="envelope-paper">
                <span>For my favourite person</span>
                <Heart size={20} />
              </div>

              <div className="envelope-front" />

              <div className="envelope-flap" />

              <div className="wax-seal">
                <Heart size={23} fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="envelope-recipient">
            <span>SEALED WITH LOVE,</span>
            <strong>For my Iqra ♡</strong>
          </div>

          <button
            className="open-letter-button"
            onClick={() => setOpened(true)}
          >
            <Mail size={17} />
            Open your letter
          </button>

          <span className="envelope-hint">
            ✧ A LITTLE LETTER, JUST FOR YOU ✧
          </span>

        </section>
      ) : (
        <section className="letter-reading">

          <div className="letter-reveal-heading">
            <span className="letter-eyebrow">
              <Heart size={13} />
              WRITTEN WITH ALL MY LOVE
            </span>

            <h1>
              To my <em>Iqra...</em>
            </h1>

            <p>Something I've been wanting to tell you. ♡</p>
          </div>

          <article className="letter-paper">

            <div className="paper-decoration">✧</div>

            <div className="paper-top">
              <span>OUR LITTLE UNIVERSE</span>
              <Heart size={18} />
            </div>

            <div className="paper-divider" />

            <h2>To my beautiful Iqra,</h2>

            <p className="letter-greeting">
              My favourite person, my little universe... ❤️
            </p>

            <p>
              <strong>Happy New Year, my love!</strong>
            </p>

            <p>
              Here we are, stepping into another year, and honestly,
              I don't even know where to begin. There are so many
              things I want to tell you, so many feelings I want to
              put into words, and so many little things I wish I
              could make you understand about how special you are
              to me.
            </p>

            <p>
              First of all, thank you. Thank you for being a part
              of my life. Thank you for every conversation, every
              laugh, every random update, every silly argument,
              every little moment and every memory we've made
              along the way. Thank you for being someone whose
              presence can make an ordinary day feel a little
              more beautiful.
            </p>

            <p>
              You probably don't realise how many times you've
              made me smile without even knowing it. Sometimes
              it's just a message from you, sometimes it's
              something completely random you say, sometimes
              it's your reactions, your laughter or just the
              thought of you. And somehow, those little things
              stay with me. They become moments I find myself
              remembering and smiling about all over again.
            </p>

            <p>
              I genuinely hope you know how much you mean to me.
              I don't want you to ever feel that you're just
              another person in my life, because you're not.
              You've become someone incredibly special to me,
              someone whose happiness matters to me, someone
              I want to see doing well, achieving everything
              she dreams of and becoming everything she wants
              to be.
            </p>

            <p>
              And I hope you never doubt how much I love you.
              Because I really, really do. I love you in ways
              that sometimes even I struggle to explain. I love
              your smile, your voice, your little habits, your
              random moods, your way of being, and all those
              tiny things that perhaps you don't even notice
              about yourself. I love the person you are, not
              just on your happiest days, but also on the days
              when you're tired, quiet, upset or simply not
              feeling like yourself.
            </p>

            <p>
              I wish I could make every difficult day a little
              easier for you. I wish I could take away every
              worry that makes you overthink, every little thing
              that makes you feel low, and every moment when
              you forget just how wonderful you are. I know
              I can't make life perfect, but I hope I can
              always be someone who reminds you that you aren't
              alone, that you matter and that there's someone
              genuinely rooting for you.
            </p>

            <p>
              As we enter this new year, I have so many wishes
              for you. I hope this year is gentle with your
              heart. I hope you get opportunities that make
              you excited about life, achieve things that make
              you incredibly proud, experience happiness that
              stays, and find peace even on the days when
              things don't go according to plan. I hope you
              laugh until your stomach hurts, make beautiful
              memories, discover new things, grow into an even
              stronger version of yourself and never settle
              for anything less than the happiness you deserve.
            </p>

            <p>
              And selfishly, I hope I get to be a part of many
              of those moments.
            </p>

            <p>
              I want more conversations with you, more random
              nonsense, more laughter, more pictures, more
              little celebrations, more memories and more of
              all the things that make our little world ours.
              I don't know exactly what this year has planned
              for us, but I know that I would love to keep
              making beautiful memories with you.
            </p>

            <p>
              Now, about this little corner of the internet...
            </p>

            <p>
              I've been putting this together with you in mind.
              It's not some expensive present or something
              extraordinary that I can wrap up and hand over.
              It's a little labour of love, something I've been
              creating with my own time, effort and a whole
              lot of feelings for you.
            </p>

            <p>
              Every little section, every detail and every word
              here has a reason behind it. I wanted to create
              something that you could open and explore,
              something that holds little pieces of us and
              gives you a reason to smile whenever you visit it.
            </p>

            <p>
              And before you think this is all there is,
              let me tell you something:
              <strong> THIS IS STILL A WORK IN PROGRESS!</strong>
            </p>

            <p>
              I'm still building our little universe, and there
              are more things I want to add, more surprises
              I'm planning, more memories to put together and
              more little corners of this website that are yet
              to come. So don't consider this the finished
              version. Think of it as something that's going
              to keep growing, just like the memories I hope
              we'll continue making.
            </p>

            <p>
              I might not get every little detail perfect
              right away, but I promise there's a lot of
              love behind every bit of it.
            </p>

            <p>
              And one more thing, my bby pattu boyy...
              No matter how much you grow, how many things
              change, how many new chapters life brings,
              you'll always be my lil bby pattu boyy.
              The one I'll want to pamper, tease, annoy,
              make smile and remind of how loved she is.
              You can be all grown up and independent,
              but to me, you'll always have that special
              little place where you're my precious bby.
              And I hope you never lose that beautiful
              little side of yours. 🥹❤️
            </p>

            <p>
              If there's one thing I want you to take away
              from this letter, it's this: please never
              underestimate how special you are to me.
              I hope you always feel appreciated, respected,
              cared for and loved. I hope you never have
              to question whether your presence makes a
              difference in my life, because it does.
              More than words can ever properly explain.
            </p>

            <p>
              Thank you for being part of my days, my thoughts,
              my smiles and so many of my favourite memories.
            </p>

            <p>
              <strong>
                Here's to you, Iqra. To your happiness,
                your dreams, your beautiful smile, and to
                another year of our little universe.
              </strong>
            </p>

            <p>
              May this year bring you a thousand reasons
              to smile. And whenever you need a reminder
              of how loved you are, I hope you find a
              little piece of that love waiting for you
              right here.
            </p>

            <p className="letter-final-words">
              I love you, Iqra. More than these words,
              more than this website could ever hold,
              and in more ways than sixty languages
              could ever explain.
            </p>

            <div className="letter-signature">
              <span>With all my heart,</span>
              <strong>Always yours. ❤️</strong>
            </div>

            <div className="paper-divider" />

            <p className="letter-ps">
              P.S. Our little universe is still growing.
              Come back soon, there's always more love
              to discover. ♡
            </p>

            <div className="paper-bottom">
              MADE WITH LOVE · JUST FOR YOU
              <Heart size={15} />
            </div>

          </article>

          <button
            className="letter-restart"
            onClick={() => setOpened(false)}
          >
            <Heart size={15} />
            Close your letter
          </button>

          <span className="letter-bottom-note">
            SOME WORDS COME STRAIGHT FROM THE HEART.
          </span>

        </section>
      )}

    </main>
  );
}
