
import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
  MessageCircle,
  CalendarDays,
  Clock3,
  Images,
  RotateCcw,
} from "lucide-react";

import "./WhatsAppWrapped.css";

const chapters = [
  "The beginning",
  "Half a million moments",
  "You & me",
  "Month by month",
  "That one day",
  "When we talk",
  "Our favourite days",
  "Our emoji language",
  "Our dictionary",
  "Little moments",
  "The timeline",
  "Just us",
];

const number = (n) =>
  Number(n || 0).toLocaleString("en-IN");

const monthName = (value) =>
  new Date(`${value}-02T12:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

const fullDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

function WrappedTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="wrapped-tooltip">
      <strong>{monthName(label)}</strong>
      <span>{number(payload[0].value)} messages</span>
    </div>
  );
}

function ChapterProgress({ current, total, onSelect }) {
  return (
    <div className="chapter-progress">
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          className={index <= current ? "progress-active" : ""}
          onClick={() => onSelect(index)}
          aria-label={`Go to chapter ${index + 1}`}
        />
      ))}
    </div>
  );
}

export default function WhatsAppWrapped() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  const [chapter, setChapter] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [monthOpen, setMonthOpen] = useState(false);

  // LOAD WHATSAPP DATA
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}whatsapp-wrapped-data.json`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}: Could not load JSON`
          );
        }

        const rawText = await response.text();
        console.log("WhatsApp JSON response:", rawText.slice(0, 300));

        const parsedData = JSON.parse(rawText);

        if (
          !parsedData.monthly ||
          !parsedData.daily ||
          !parsedData.senders
        ) {
          throw new Error("JSON is missing required data fields.");
        }

        setData(parsedData);
        setError(false);
        console.log("WhatsApp Wrapped data loaded successfully!");
      } catch (err) {
        console.error("WHATSAPP WRAPPED ERROR:", err);
        setError(true);
      }
    };

    loadData();
  }, []);

  const monthly = data?.monthly || [];
  const daily = data?.daily || [];

  // DAILY DATA FOR SELECTED MONTH
  const monthStats = useMemo(() => {
    if (!selectedMonth) return [];

    return daily.filter((item) =>
      item.date.startsWith(selectedMonth)
    );
  }, [daily, selectedMonth]);

  // MONTH'S BUSIEST DAY
  const bestDay = useMemo(() => {
    if (!monthStats.length) return null;

    return monthStats.reduce((best, item) =>
      item.count > best.count ? item : best
    );
  }, [monthStats]);

  if (error) {
    return (
      <section className="wrapped-loading">
        <Heart size={30} />
        <h2>Our universe is taking a little break.</h2>
        <p>
          Unable to load the WhatsApp data.
          Please check the JSON file inside public.
        </p>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="wrapped-loading">
        <Sparkles size={30} />
        <h2>Gathering our little moments...</h2>
        <p>Just a second.</p>
      </section>
    );
  }

  // NAVIGATION
  const next = () => {
    setChapter((value) =>
      Math.min(value + 1, chapters.length - 1)
    );

    setSelectedMonth(null);
    setMonthOpen(false);
  };

  const previous = () => {
    setChapter((value) => Math.max(value - 1, 0));

    setSelectedMonth(null);
    setMonthOpen(false);
  };

  const start = () => {
    setChapter(0);
    setSelectedMonth(null);
    setMonthOpen(false);
  };

  const goToChapter = (index) => {
    setChapter(index);
    setSelectedMonth(null);
    setMonthOpen(false);
  };

  // SENDER STATISTICS
  const senderTotal = Object.values(data.senders || {}).reduce(
    (sum, value) => sum + value,
    0
  );

  const myMessages = data.senders?.["Muhiyaddin"] || 0;
  const herMessages = data.senders?.["ya Amar ❤️"] || 0;

  const myPercentage = senderTotal
    ? Math.round((myMessages / senderTotal) * 100)
    : 0;

  const herPercentage = senderTotal
    ? 100 - myPercentage
    : 0;

  // ACTIVITY STATISTICS
  const busiestHour = [...(data.hourly || [])].sort(
    (a, b) => b.count - a.count
  )[0];

  const busiestWeekday = [...(data.weekdays || [])].sort(
    (a, b) => b.count - a.count
  )[0];

  const topEmoji = data.topEmojis?.[0] || ["❤️", 0];
  const topWord = data.topWords?.[0] || ["love", 0];

  const currentMonth = selectedMonth
    ? monthly.find((item) => item.month === selectedMonth)
    : null;

  // ==========================================
  // INDIVIDUAL MONTH DETAIL PAGE
  // ==========================================

  if (chapter === 3 && monthOpen && currentMonth) {
    const average = monthStats.length
      ? Math.round(currentMonth.count / monthStats.length)
      : 0;

    return (
      <section className="wrapped-experience">

        <header className="wrapped-topbar">
          <button
            className="wrapped-exit"
            onClick={() => setMonthOpen(false)}
          >
            <ArrowLeft size={16} />
            Back to months
          </button>

          <span>✦ OUR LITTLE UNIVERSE</span>

          <span className="wrapped-chapter-count">
            MONTHLY CHAPTER
          </span>
        </header>

        <main className="wrapped-chapter-screen">
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              A CHAPTER OF OUR STORY
            </span>

            <div className="wrapped-big-icon">
              <CalendarDays />
            </div>

            <h1>{monthName(selectedMonth)}</h1>

            <div className="wrapped-huge-number">
              {number(currentMonth.count)}
            </div>

            <h2>messages exchanged.</h2>

            <p>
              Every conversation, every random moment,
              every little piece of this month.
            </p>

            {/* MONTH STATISTICS */}

            <div className="month-detail-stats">

              <article>
                <span>ACTIVE DAYS</span>
                <strong>{monthStats.length}</strong>
              </article>

              <article>
                <span>DAILY AVERAGE</span>
                <strong>{number(average)}</strong>
              </article>

              <article>
                <span>BUSIEST DAY</span>
                <strong>
                  {bestDay
                    ? new Date(`${bestDay.date}T12:00:00`).getDate()
                    : "—"}
                </strong>
              </article>

              <article className="love-you-stat">
                <span>OUR LITTLE THREE WORDS ♡</span>
                <strong>{number(currentMonth.loveYouCount)}</strong>
                <small>times we said I love you</small>
              </article>

            </div>

            {/* DAILY CONVERSATION CHART */}

            <div className="month-detail-chart">

              <span className="wrapped-eyebrow">
                DAY BY DAY
              </span>

              <h2>Our conversations this month.</h2>

              <div style={{ width: "100%", height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthStats}
                    margin={{
                      top: 15,
                      right: 10,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      stroke="#ffffff12"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="date"
                      tick={{ fill: "#b9b8aa", fontSize: 10 }}
                      tickFormatter={(value) =>
                        value.slice(-2)
                      }
                    />

                    <YAxis
                      hide
                    />

                    <Tooltip
                      labelFormatter={fullDate}
                      formatter={(value) => [
                        `${number(value)} messages`,
                        "Conversations",
                      ]}
                    />

                    <Bar
                      dataKey="count"
                      fill="#c5a66a"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

            </div>

            {/* BUSIEST DAY */}

            {bestDay && (
              <div className="wrapped-fact">
                <CalendarDays />

                <span>
                  Our busiest day was{" "}
                  {fullDate(bestDay.date)} with{" "}
                  {number(bestDay.count)} messages.
                </span>
              </div>
            )}

            {/* DAILY ACTIVITY LIST */}

            <div className="month-day-list">

              <span className="wrapped-eyebrow">
                THE LITTLE DETAILS
              </span>

              <h2>Every day counted.</h2>

              {monthStats.map((item) => (
                <div
                  className="month-day-row"
                  key={item.date}
                >
                  <span>{fullDate(item.date)}</span>
                  <strong>
                    {number(item.count)} messages
                  </strong>
                </div>
              ))}

            </div>

            {/* BACK TO MONTHS */}

            <button
              className="wrapped-control-primary"
              style={{ marginTop: 40 }}
              onClick={() => {
                setMonthOpen(false);
                setSelectedMonth(null);
              }}
            >
              Explore another month
              <ArrowRight size={17} />
            </button>

          </div>
        </main>

        <div className="wrapped-chapter-caption">
          {monthName(selectedMonth).toUpperCase()}
        </div>

      </section>
    );
  }

  // ==========================================
  // MAIN 12 CHAPTER EXPERIENCE
  // ==========================================

  const chapterContent = () => {
    switch (chapter) {

      // CHAPTER 1
      case 0:
        return (
          <div className="wrapped-story opening-story">

            <span className="wrapped-eyebrow">
              THE BEGINNING
            </span>

            <div className="wrapped-big-icon">
              <Heart />
            </div>

            <h1>
              Every universe
              <br />
              has a beginning.
            </h1>

            <p>
              Ours started with a conversation.
              And somehow, one message became thousands
              of little moments.
            </p>

            <div className="wrapped-opening-date">
              {fullDate(data.period.start)}
              <span>✦</span>
              {fullDate(data.period.end)}
            </div>

          </div>
        );

      // CHAPTER 2
      case 1:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 02 · THE BIG NUMBER
            </span>

            <h1 className="wrapped-huge-number">
              {number(data.totalMessages)}
            </h1>

            <h2>messages exchanged.</h2>

            <p>
              That's {number(data.totalMessages)} separate
              little moments living inside one conversation.
            </p>

            <div className="wrapped-fact">
              <MessageCircle />
              <span>
                And every single one became part of our story.
              </span>
            </div>

          </div>
        );

      // CHAPTER 3
      case 2:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 03 · TWO SIDES, ONE STORY
            </span>

            <h1>You & me.</h1>

            <p>
              Two people, filling the same conversation.
            </p>

            <div className="sender-comparison">

              <div className="sender-number">
                <span>MUHIYADDIN</span>
                <strong>{number(myMessages)}</strong>
                <small>{myPercentage}% of messages</small>
              </div>

              <div className="sender-number">
                <span>IQRA</span>
                <strong>{number(herMessages)}</strong>
                <small>{herPercentage}% of messages</small>
              </div>

            </div>

            <div className="sender-bar">
              <div style={{ width: `${myPercentage}%` }} />
              <div style={{ width: `${herPercentage}%` }} />
            </div>

            <p className="wrapped-note">
              {myMessages > herMessages
                ? "I sent more messages. I clearly had a lot to say."
                : "She sent more messages. She clearly had a lot to say."}
            </p>

          </div>
        );

      // CHAPTER 4
      case 3:
        return (
          <div className="wrapped-story wrapped-month-story">

            <span className="wrapped-eyebrow">
              CHAPTER 04 · THE MONTHS
            </span>

            <h1>
              Our story,
              <br />
              <em>month by month.</em>
            </h1>

            <p>
              Choose a month. Open its little chapter.
            </p>

            {/* MONTHLY CHART */}

            <div className="wrapped-month-chart">

              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={monthly}
                  margin={{
                    top: 10,
                    right: 10,
                    left: 0,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    stroke="#ffffff12"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#b9b8aa", fontSize: 10 }}
                    tickFormatter={(value) =>
                      new Date(`${value}-02T12:00:00`)
                        .toLocaleDateString("en-US", {
                          month: "short",
                          year: "2-digit",
                        })
                    }
                  />

                  <YAxis hide />

                  <Tooltip content={<WrappedTooltip />} />

                  <Bar
                    dataKey="count"
                    radius={[5, 5, 0, 0]}
                    cursor="pointer"
                    onClick={(entry) => {
                      if (entry?.month) {
                        setSelectedMonth(entry.month);
                      }
                    }}
                  >
                    {monthly.map((item) => (
                      <Cell
                        key={item.month}
                        fill={
                          item.month === selectedMonth
                            ? "#f2d9a3"
                            : "#c5a66a"
                        }
                      />
                    ))}
                  </Bar>

                </BarChart>
              </ResponsiveContainer>

            </div>

            {/* SELECTED MONTH */}

            {selectedMonth && currentMonth && (
              <div className="selected-month-panel">

                <span>
                  {monthName(selectedMonth)}
                </span>

                <strong>
                  {number(currentMonth.count)} messages
                </strong>

                <button
                  onClick={() => setMonthOpen(true)}
                >
                  Open this month
                  <ArrowRight size={15} />
                </button>

              </div>
            )}

            {/* MONTH PICKER */}

            <div className="month-picker-list">

              {monthly.map((item) => (
                <button
                  key={item.month}
                  className={
                    selectedMonth === item.month
                      ? "selected"
                      : ""
                  }
                  onClick={() => {
                    setSelectedMonth(item.month);
                    setMonthOpen(false);
                  }}
                >
                  {monthName(item.month)}

                  <strong>
                    {number(item.count)}
                  </strong>
                </button>
              ))}

            </div>

          </div>
        );

      // CHAPTER 5
      case 4:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 05 · THE RECORD
            </span>

            <h1>
              That one
              <br />
              very busy day.
            </h1>

            <div className="wrapped-huge-number">
              {number(data.busiestDay[1])}
            </div>

            <h2>messages in a single day.</h2>

            <div className="wrapped-feature-date">
              {fullDate(data.busiestDay[0])}
            </div>

            <p>
              Some days just have more stories than others.
              This one had a LOT to say.
            </p>

          </div>
        );

      // CHAPTER 6
      case 5:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 06 · THE HOURS
            </span>

            <h1>When we talk.</h1>

            <p>
              Our conversations across the 24 hours of a day.
            </p>

            <div className="wrapped-chart-area">

              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data.hourly}>

                  <CartesianGrid
                    stroke="#ffffff12"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="hour"
                    tick={{ fill: "#b9b8aa", fontSize: 10 }}
                    tickFormatter={(value) =>
                      `${String(value).padStart(2, "0")}:00`
                    }
                  />

                  <YAxis hide />

                  <Tooltip
                    formatter={(value) => [
                      number(value),
                      "Messages",
                    ]}
                    labelFormatter={(value) =>
                      `${String(value).padStart(2, "0")}:00`
                    }
                  />

                  <Area
                    dataKey="count"
                    type="monotone"
                    stroke="#d7b879"
                    fill="#c5a66a35"
                    strokeWidth={3}
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>

            <div className="wrapped-fact">
              <Clock3 />

              <span>
                Our busiest hour was around{" "}
                {String(busiestHour?.hour ?? 0).padStart(2, "0")}:00.
              </span>
            </div>

          </div>
        );

      // CHAPTER 7
      case 6:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 07 · THE WEEK
            </span>

            <h1>Our favourite days.</h1>

            <p>
              Seven days. A lot of conversations.
            </p>

            <div className="weekday-list">

              {data.weekdays.map((item) => {
                const maximum = Math.max(
                  ...data.weekdays.map((day) => day.count)
                );

                return (
                  <div
                    className="weekday-row"
                    key={item.day}
                  >
                    <span>{item.day}</span>

                    <div className="weekday-track">
                      <div
                        style={{
                          width: `${maximum ? (item.count / maximum) * 100 : 0}%`,
                        }}
                      />
                    </div>

                    <strong>{number(item.count)}</strong>
                  </div>
                );
              })}

            </div>

            <div className="wrapped-fact">
              <CalendarDays />

              <span>
                {busiestWeekday?.day} was our busiest
                day of the week.
              </span>
            </div>

          </div>
        );

      // CHAPTER 8
      case 7:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 08 · OUR EMOJI LANGUAGE
            </span>

            <h1>
              Sometimes,
              <br />
              words aren't enough.
            </h1>

            <p>
              Our most-used emojis, ranked by appearances.
            </p>

            <div className="emoji-wall">

              {data.topEmojis.slice(0, 12).map(
                ([emoji, count], index) => (
                  <div
                    className={`emoji-tile emoji-size-${index % 4}`}
                    key={emoji}
                  >
                    <span>{emoji}</span>
                    <strong>{number(count)}</strong>
                  </div>
                )
              )}

            </div>

            <div className="wrapped-fact">
              <span className="fact-emoji">
                {topEmoji[0]}
              </span>

              <span>
                Our most-used emoji appeared{" "}
                {number(topEmoji[1])} times.
              </span>
            </div>

          </div>
        );

      // CHAPTER 9
      case 8:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 09 · OUR DICTIONARY
            </span>

            <h1>
              Words that
              <br />
              sound like us.
            </h1>

            <p>
              Some words just keep finding their way into our chats.
            </p>

            <div className="word-cloud">

              {data.topWords.slice(0, 20).map(
                ([word, count], index) => (
                  <span
                    key={word}
                    style={{
                      fontSize: `${
                        14 +
                        (index < 5 ? 12 : index < 10 ? 6 : 0)
                      }px`,
                    }}
                  >
                    {word}
                    <small>{number(count)}</small>
                  </span>
                )
              )}

            </div>

            <div className="wrapped-fact">
              <span className="word-feature">
                {topWord[0]}
              </span>

              <span>
                Our most-used word appeared{" "}
                {number(topWord[1])} times.
              </span>
            </div>

          </div>
        );

      // CHAPTER 10
      case 9:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 10 · THE ARCHIVE
            </span>

            <div className="wrapped-big-icon">
              <Images />
            </div>

            <h1>
              Little moments
              <br />
              worth keeping.
            </h1>

            <div className="wrapped-huge-number">
              {number(data.mediaMessages)}
            </div>

            <h2>media messages.</h2>

            <p>
              Photos, videos and other shared media.
              Little pieces of life sent back and forth.
            </p>

          </div>
        );

      // CHAPTER 11
      case 10:
        return (
          <div className="wrapped-story">

            <span className="wrapped-eyebrow">
              CHAPTER 11 · THE TIMELINE
            </span>

            <h1>
              A story that
              <br />
              kept growing.
            </h1>

            <p>
              From the first recorded message to the latest.
            </p>

            <div className="timeline-summary">

              <div>
                <span>THE FIRST DAY</span>
                <strong>{fullDate(data.period.start)}</strong>
              </div>

              <div className="timeline-line">
                <Heart size={18} />
              </div>

              <div>
                <span>THE LATEST DAY</span>
                <strong>{fullDate(data.period.end)}</strong>
              </div>

            </div>

            <div className="timeline-months">

              {monthly.map((item) => (
                <div key={item.month}>
                  <span>{monthName(item.month)}</span>
                  <strong>{number(item.count)}</strong>
                </div>
              ))}

            </div>

          </div>
        );

      // CHAPTER 12
      default:
        return (
          <div className="wrapped-story final-story">

            <span className="wrapped-eyebrow">
              CHAPTER 12 · JUST US
            </span>

            <div className="wrapped-big-icon">
              <Heart />
            </div>

            <h1>
              And after all
              <br />
              these messages...
            </h1>

            <p className="final-message">
              there's still so much left to say.
            </p>

            <div className="final-signature">
              Muhiyaddin × Iqra
            </div>

            <span className="wrapped-final-note">
              OUR LITTLE UNIVERSE · ALWAYS
            </span>

          </div>
        );
    }
  };

  // ==========================================
  // MAIN SCREEN
  // ==========================================

  return (
    <section className="wrapped-experience">

      <header className="wrapped-topbar">

        <button
          className="wrapped-exit"
          onClick={start}
        >
          <ArrowLeft size={16} />
          Exit
        </button>

        <span>✦ OUR LITTLE UNIVERSE</span>

        <span className="wrapped-chapter-count">
          {String(chapter + 1).padStart(2, "0")} / 12
        </span>

      </header>

      <ChapterProgress
        current={chapter}
        total={chapters.length}
        onSelect={goToChapter}
      />

      <main
        className="wrapped-chapter-screen"
        key={chapter}
      >
        {chapterContent()}
      </main>

      <footer className="wrapped-controls">

        <button
          className="wrapped-control-secondary"
          onClick={previous}
          disabled={chapter === 0}
        >
          <ArrowLeft size={17} />
          Back
        </button>

        {chapter === chapters.length - 1 ? (

          <button
            className="wrapped-control-primary"
            onClick={start}
          >
            <RotateCcw size={16} />
            Relive our story
          </button>

        ) : (

          <button
            className="wrapped-control-primary"
            onClick={next}
          >
            Next chapter
            <ArrowRight size={17} />
          </button>

        )}

      </footer>

      <div className="wrapped-chapter-caption">
        {chapters[chapter].toUpperCase()}
      </div>

    </section>
  );
}
