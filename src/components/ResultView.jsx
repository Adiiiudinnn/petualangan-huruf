import { BADGES } from "../data/alphabet";

const CONFETTI_PIECES = [
  { left: "8%", delay: "0s", color: "#ff6b6b" },
  { left: "16%", delay: "0.25s", color: "#fcc419" },
  { left: "26%", delay: "0.1s", color: "#51cf66" },
  { left: "36%", delay: "0.4s", color: "#4dabf7" },
  { left: "48%", delay: "0.15s", color: "#845ef7" },
  { left: "58%", delay: "0.35s", color: "#f06595" },
  { left: "68%", delay: "0.05s", color: "#ff922b" },
  { left: "78%", delay: "0.3s", color: "#20c997" },
  { left: "88%", delay: "0.2s", color: "#5c7cfa" },
  { left: "94%", delay: "0.45s", color: "#fcc419" }
];

export default function ResultView({
  gameTitle,
  score,
  stars,
  totalQuestions,
  isNewBest,
  newlyUnlockedBadges,
  onPlayAgain,
  onGoHome
}) {
  const ratio = totalQuestions > 0 ? stars / totalQuestions : 0;
  const showConfetti = ratio >= 0.5;

  let headline = "Terus Semangat Belajar!";
  let trophy = "🌟";
  if (ratio >= 0.9) {
    headline = "Luar Biasa Sempurna!";
    trophy = "🏆";
  } else if (ratio >= 0.7) {
    headline = "Hebat Sekali!";
    trophy = "🥇";
  } else if (ratio >= 0.5) {
    headline = "Bagus Sekali!";
    trophy = "🎉";
  }

  const unlockedObjects = BADGES.filter((b) =>
    newlyUnlockedBadges.includes(b.id)
  );

  return (
    <section className="result-container">
      <div className="result-card">
        {showConfetti && (
          <div className="confetti-layer" aria-hidden="true">
            {CONFETTI_PIECES.map((piece, idx) => (
              <span
                key={idx}
                className="confetti-piece"
                style={{
                  left: piece.left,
                  animationDelay: piece.delay,
                  backgroundColor: piece.color
                }}
              />
            ))}
          </div>
        )}

        <div className="trophy" aria-hidden="true">
          {trophy}
        </div>

        <span className="hero-tag">🎊 {gameTitle} Selesai</span>

        {isNewBest && (
          <div className="new-best-banner">🌟 Rekor Bintang Baru!</div>
        )}

        <h1>{headline}</h1>

        <p>
          Kamu sudah menyelesaikan semua tantangan. Terus berlatih setiap hari,
          ya!
        </p>

        <div className="result-score">
          {score}
          <small>POIN</small>
        </div>

        <div className="result-stars" aria-label={`${stars} bintang`}>
          {stars > 0 ? "⭐".repeat(stars) : "🌱"}
        </div>

        <h3>
          Kamu mendapatkan {stars} dari {totalQuestions} bintang!
        </h3>

        {unlockedObjects.length > 0 && (
          <div className="unlocked-alert">
            <strong>🏅 Stiker Baru Terbuka!</strong>
            <div className="unlocked-badges-row">
              {unlockedObjects.map((badge) => (
                <span key={badge.id} className="unlocked-chip">
                  {badge.icon} {badge.title}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="result-actions">
          <button
            type="button"
            className="primary-button"
            onClick={onPlayAgain}
          >
            🔄 Main Lagi
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={onGoHome}
          >
            🏠 Menu Utama
          </button>
        </div>
      </div>
    </section>
  );
}
