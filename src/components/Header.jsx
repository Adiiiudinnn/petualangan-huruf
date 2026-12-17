import { BADGES } from "../data/alphabet";

export default function Header({
  totalStars,
  totalPoints,
  unlockedCount,
  muted,
  onToggleMute,
  onOpenBadges,
  onGoHome
}) {
  return (
    <header className="header">
      <button
        type="button"
        className="logo"
        onClick={onGoHome}
        aria-label="Kembali ke beranda Dunia Huruf"
      >
        <span className="logo-icon" aria-hidden="true">🌈</span>
        <span>Dunia Huruf</span>
      </button>

      <div className="header-actions">
        <button
          type="button"
          className="pill-button badge-pill"
          onClick={onOpenBadges}
          title="Lihat Koleksi Stiker & Progres"
        >
          <span aria-hidden="true">🏅</span>
          <span>
            {unlockedCount}/{BADGES.length}
          </span>
        </button>

        <div
          className="score-box"
          title={`Total ${totalPoints} Poin`}
        >
          <span aria-hidden="true">⭐</span>
          <span>{totalStars} Bintang</span>
        </div>

        <button
          type="button"
          className={`icon-toggle ${muted ? "is-muted" : ""}`}
          onClick={onToggleMute}
          aria-label={muted ? "Aktifkan suara" : "Matikan suara"}
          title={muted ? "Suara Mati — Klik untuk aktifkan" : "Suara Aktif — Klik untuk matikan"}
        >
          {muted ? "🔇" : "🔊"}
        </button>
      </div>
    </header>
  );
}
