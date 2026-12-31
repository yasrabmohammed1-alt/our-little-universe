
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
  X,
} from "lucide-react";
import "./LanguagesOfLove.css";

const languages = [
  ["English", "I love you", "♡"],
  ["Arabic", "أحبك", "♡"],
  ["French", "Je t'aime", "♡"],
  ["Spanish", "Te amo", "♡"],
  ["Italian", "Ti amo", "♡"],
  ["German", "Ich liebe dich", "♡"],
  ["Portuguese", "Eu te amo", "♡"],
  ["Turkish", "Seni seviyorum", "♡"],
  ["Hindi", "मैं तुमसे प्यार करता हूँ", "♡"],
  ["Urdu", "میں تم سے محبت کرتا ہوں", "♡"],
  ["Bengali", "আমি তোমাকে ভালোবাসি", "♡"],
  ["Japanese", "愛してる", "♡"],
  ["Korean", "사랑해", "♡"],
  ["Chinese", "我爱你", "♡"],
  ["Russian", "Я тебя люблю", "♡"],
  ["Greek", "Σ' αγαπώ", "♡"],
  ["Dutch", "Ik hou van jou", "♡"],
  ["Swedish", "Jag älskar dig", "♡"],
  ["Norwegian", "Jeg elsker deg", "♡"],
  ["Danish", "Jeg elsker dig", "♡"],
  ["Finnish", "Rakastan sinua", "♡"],
  ["Polish", "Kocham cię", "♡"],
  ["Ukrainian", "Я тебе кохаю", "♡"],
  ["Romanian", "Te iubesc", "♡"],
  ["Czech", "Miluji tě", "♡"],
  ["Hungarian", "Szeretlek", "♡"],
  ["Persian", "دوستت دارم", "♡"],
  ["Hebrew", "אני אוהב אותך", "♡"],
  ["Thai", "ฉันรักคุณ", "♡"],
  ["Vietnamese", "Anh yêu em", "♡"],
  ["Indonesian", "Aku cinta kamu", "♡"],
  ["Malay", "Saya cintakan awak", "♡"],
  ["Filipino", "Mahal kita", "♡"],
  ["Swahili", "Nakupenda", "♡"],
  ["Zulu", "Ngiyakuthanda", "♡"],
  ["Afrikaans", "Ek is lief vir jou", "♡"],
  ["Irish", "Tá grá agam duit", "♡"],
  ["Welsh", "Rwy'n dy garu di", "♡"],
  ["Icelandic", "Ég elska þig", "♡"],
  ["Latin", "Te amo", "♡"],
  ["Esperanto", "Mi amas vin", "♡"],
  ["Tamil", "நான் உன்னை காதலிக்கிறேன்", "♡"],
  ["Telugu", "నేను నిన్ను ప్రేమిస్తున్నాను", "♡"],
  ["Kannada", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", "♡"],
  ["Malayalam", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "♡"],
  ["Gujarati", "હું તને પ્રેમ કરું છું", "♡"],
  ["Punjabi", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "♡"],
  ["Marathi", "माझं तुझ्यावर प्रेम आहे", "♡"],
  ["Nepali", "म तिमीलाई माया गर्छु", "♡"],
  ["Persian", "عاشقتم", "♡"],
  ["Georgian", "მიყვარხარ", "♡"],
  ["Armenian", "Ես սիրում եմ քեզ", "♡"],
  ["Croatian", "Volim te", "♡"],
  ["Serbian", "Волим те", "♡"],
  ["Bulgarian", "Обичам те", "♡"],
  ["Albanian", "Të dua", "♡"],
  ["Basque", "Maite zaitut", "♡"],
  ["Catalan", "T'estimo", "♡"],
  ["Hawaiian", "Aloha wau iā ʻoe", "♡"],
  ["Maori", "Aroha ahau ki a koe", "♡"],
  ["Yoruba", "Mo nifẹ rẹ", "♡"],
];

const heartPositions = Array.from({ length: 60 }, (_, index) => {
  const ring = Math.floor(index / 12);
  const position = index % 12;

  const scale = 0.28 + ring * 0.18;
  const angle = (position / 12) * Math.PI * 2;

  const x = 16 * Math.pow(Math.sin(angle), 3);
  const y =
    13 * Math.cos(angle) -
    5 * Math.cos(2 * angle) -
    2 * Math.cos(3 * angle) -
    Math.cos(4 * angle);

  return {
    left: 50 + (x / 17) * 43 * scale,
    top: 52 - (y / 17) * 43 * scale,
  };
});

function LanguagesOfLove({ onBack }) {
  const [active, setActive] = useState(null);
  const [discovered, setDiscovered] = useState([]);
  const [showFinale, setShowFinale] = useState(false);

  const selectStar = (index) => {
    setActive(index);
    setShowFinale(false);

    setDiscovered((previous) =>
      previous.includes(index) ? previous : [...previous, index]
    );
  };

  const nextStar = () => {
    if (active !== null) {
      selectStar((active + 1) % languages.length);
    }
  };

  const previousStar = () => {
    if (active !== null) {
      selectStar((active - 1 + languages.length) % languages.length);
    }
  };

  return (
    <main className="love-universe">
      <button className="universe-back" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to our universe
      </button>

      <header className="universe-heading">
        <span className="universe-eyebrow">
          <Sparkles size={13} /> A CONSTELLATION OF LOVE
        </span>

        <h1>
          60 ways to say <em>I love you.</em>
        </h1>

        <p>
          Sixty little stars. Sixty languages.
          <br />
          One feeling that always leads back to you.
        </p>
      </header>

      <section className="galaxy-area">
        <div className="galaxy-glow" />

        <div className="heart-galaxy">
          <div className="heart-outline-glow" />

          {heartPositions.map((position, index) => (
            <button
              key={index}
              className={`galaxy-star ${
                active === index ? "selected-star" : ""
              } ${
                discovered.includes(index) ? "discovered-star" : ""
              }`}
              style={{
                left: `${position.left}%`,
                top: `${position.top}%`,
                animationDelay: `${(index % 9) * 0.23}s`,
              }}
              onClick={() => selectStar(index)}
              aria-label={`Discover ${languages[index][0]}`}
              title={`Discover ${languages[index][0]}`}
            >
              <span />
            </button>
          ))}
        </div>

        <div className="galaxy-instruction">
          ✧ Choose any star to discover a little confession ✧
        </div>
      </section>

      <div className="universe-progress">
        <div className="progress-label">
          <span>STARS DISCOVERED</span>
          <span>{discovered.length} / 60</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${(discovered.length / 60) * 100}%` }}
          />
        </div>
      </div>

      {active !== null && !showFinale && (
        <section className="love-reveal">
          <button
            className="close-reveal"
            onClick={() => setActive(null)}
            aria-label="Close confession"
          >
            <X size={18} />
          </button>

          <span className="reveal-number">
            A LITTLE CONFESSION · {String(active + 1).padStart(2, "0")}
          </span>

          <h2>{languages[active][0]}</h2>

          <div className="reveal-translation">
            {languages[active][1]}
          </div>

          <span className="reveal-heart">♡</span>

          <div className="reveal-controls">
            <button onClick={previousStar}>
              <ArrowLeft size={15} /> Previous
            </button>

            <button onClick={nextStar}>
              Next <ArrowRight size={15} />
            </button>
          </div>
        </section>
      )}

      {discovered.length === 60 && (
        <button
          className="finale-button"
          onClick={() => {
            setShowFinale(true);
            setActive(null);
          }}
        >
          <Heart size={16} /> Discover the meaning of all 60 stars
        </button>
      )}

      {showFinale && (
        <section className="love-finale">
          <span className="finale-sparkle">
            <Sparkles size={24} />
          </span>

          <span className="reveal-number">THE MOST IMPORTANT CONFESSION</span>

          <h2>Every language.</h2>
          <h2 className="finale-highlight">Every universe.</h2>

          <p>
            If I had to choose one feeling,
            one person, and one universe
            to keep coming back to...
          </p>

          <strong>It would always be you.</strong>

          <Heart className="finale-heart" size={32} />

          <button onClick={() => setShowFinale(false)}>
            Back to our stars
          </button>
        </section>
      )}

      <footer className="universe-footer">
        MADE WITH LOVE, FOR YOU. ALWAYS. ♡
      </footer>
    </main>
  );
}

export default LanguagesOfLove;
