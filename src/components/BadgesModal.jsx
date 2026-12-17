import { useState } from "react";
import { ALPHABET, BADGES } from "../data/alphabet";

export default function BadgesModal({ progress, onClose, onResetProgress }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const unlockedSet = new Set(progress.unlockedBadges);
  const learnedPercent = Math.round(
    (progress.learnedLetters.length / ALPHABET.length) * 100
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
      onClick={onClose}
    >
      <div className="modal-card badges-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="hero-tag">🏆 Pencapaian Belajar</span>
            <h2 id="badges-modal-title">Koleksi Stiker & Progres</h2>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Tutup jendela stiker"
          >
            ✕
          </button>
        </div>

        <div className="stats-row">
          <div className="stat-box">
            <strong>⭐ {progress.totalStars}</strong>
            <span>Total Bintang</span>
          </div>
          <div className="stat-box">
            <strong>🎯 {progress.totalPoints}</strong>
            <span>Total Poin</span>
          </div>
          <div className="stat-box">
            <strong>🎮 {progress.gamesCompleted}</strong>
            <span>Kuis Selesai</span>
          </div>
          <div className="stat-box">
            <strong>
              🔤 {progress.learnedLetters.length}/{ALPHABET.length}
            </strong>
            <span>Huruf ({learnedPercent}%)</span>
          </div>
        </div>

        <div className="badges-grid">
          {BADGES.map((badge) => {
            const isUnlocked = unlockedSet.has(badge.id);

            return (
              <div
                key={badge.id}
                className={`badge-item ${isUnlocked ? "unlocked" : "locked"}`}
              >
                <div className="badge-icon" aria-hidden="true">
                  {isUnlocked ? badge.icon : "🔒"}
                </div>
                <div className="badge-info">
                  <strong>{badge.title}</strong>
                  <small>{badge.description}</small>
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-footer-actions">
          {!confirmReset ? (
            <button
              type="button"
              className="danger-text-button"
              onClick={() => setConfirmReset(true)}
            >
              🗑️ Atur Ulang Progres
            </button>
          ) : (
            <div className="confirm-reset-bar">
              <span>Yakin ingin menghapus semua bintang & stiker?</span>
              <div>
                <button
                  type="button"
                  className="secondary-button compact-btn"
                  onClick={() => setConfirmReset(false)}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className="danger-button compact-btn"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
