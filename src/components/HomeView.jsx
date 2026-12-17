import { ALPHABET, GAMES } from "../data/alphabet";
import AlphabetGrid from "./AlphabetGrid";

export default function HomeView({
  progress,
  activeLetter,
  onStartGame,
  onQuickSpeakLetter,
  onOpenBadges
}) {
  const learnedCount = progress.learnedLetters.length;
  const learnedPercent = Math.round((learnedCount / ALPHABET.length) * 100);

  return (
    <>
      <section className="hero">
        <div className="hero-bg-shapes" aria-hidden="true">
          <span className="shape shape-1" />
          <span className="shape shape-2" />
          <span className="shape shape-3" />
        </div>

        <div className="hero-content">
          <span className="hero-tag">🎓 Belajar Sambil Bermain</span>

          <h1>Halo, Sahabat Kecil! 👋</h1>

          <p>
            Selamat datang di Petualangan Dunia Huruf! Yuk kenalan dengan
            huruf A sampai Z, mainkan kuis seru, dan kumpulkan semua stiker
            bintangnya!
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => onStartGame("alphabet")}
            >
              🚀 Mulai Belajar
            </button>

            <button
              type="button"
              className="hero-ghost-button"
              onClick={onOpenBadges}
            >
              🏅 Lihat Stiker ({progress.unlockedBadges.length})
            </button>
          </div>

          <div className="hero-progress-pill">
            <div className="hero-progress-text">
              <span>Progres Huruf A–Z</span>
              <strong>
                {learnedCount}/{ALPHABET.length} Huruf ({learnedPercent}%)
              </strong>
            </div>
            <div className="hero-progress-bar">
              <div
                className="hero-progress-fill"
                style={{ width: `${learnedPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="mascot-card">
            <div className="mascot-teddy">🧸</div>
            <div className="floating-blocks">
              <span className="block block-a">A</span>
              <span className="block block-b">B</span>
              <span className="block block-c">C</span>
            </div>
            <div className="mascot-sparkles">✨ ⭐ 🌟</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <h2>🎮 Pilih Permainanmu!</h2>
            <p>Ada 6 aktivitas seru untuk melatih kemampuan membaca & huruf.</p>
          </div>
        </div>

        <div className="game-grid">
          {GAMES.map((game) => {
            const best = progress.bestStars[game.id];
            const maxStars = game.id === "spell" ? 8 : 10;

            return (
              <button
                type="button"
                key={game.id}
                className={`game-card ${game.color}`}
                onClick={() => onStartGame(game.id)}
              >
                <span className="game-badge">{game.badge}</span>

                <span className="game-icon" aria-hidden="true">
                  {game.icon}
                </span>

                <strong>{game.title}</strong>
                <small>{game.description}</small>

                {typeof best === "number" && best > 0 ? (
                  <span className="game-best">
                    ⭐ Terbaik: {best}/{maxStars}
                  </span>
                ) : (
                  <span className="play-label">Mainkan ➜</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading section-heading-row">
          <div>
            <h2>🌟 Kenalan dengan Alfabet</h2>
            <p>Ketuk kartu huruf untuk mendengarkan nama dan bendanya.</p>
          </div>

          <button
            type="button"
            className="secondary-button compact-btn"
            onClick={() => onStartGame("alphabet")}
          >
            Buka Mode Belajar ➜
          </button>
        </div>

        <AlphabetGrid
          items={ALPHABET}
          learnedLetters={progress.learnedLetters}
          activeLetter={activeLetter}
          onSelectLetter={onQuickSpeakLetter}
        />
      </section>
    </>
  );
}
