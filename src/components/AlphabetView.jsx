import { useEffect, useRef, useState } from "react";
import { ALPHABET } from "../data/alphabet";
import { playClick, speak, stopSpeaking } from "../utils/sound";
import AlphabetGrid from "./AlphabetGrid";

export default function AlphabetView({
  learnedLetters,
  activeLetter,
  onMarkLearned,
  onSetActiveLetter,
  onGoHome
}) {
  const [filter, setFilter] = useState("all");
  const [spotlightItem, setSpotlightItem] = useState(null);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const autoPlayRef = useRef(false);
  const timerRef = useRef(null);

  const filteredAlphabet = ALPHABET.filter((item) => {
    if (filter === "vowel") return item.isVowel;
    if (filter === "consonant") return !item.isVowel;
    return true;
  });

  function stopAutoPlay() {
    autoPlayRef.current = false;
    setAutoPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    stopSpeaking();
    onSetActiveLetter(null);
  }

  useEffect(() => {
    return () => {
      autoPlayRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      stopSpeaking();
    };
  }, []);

  function handleFilterChange(nextFilter) {
    playClick();
    stopAutoPlay();
    setFilter(nextFilter);
  }

  function speakLetterItem(item) {
    onSetActiveLetter(item.letter);
    onMarkLearned(item.letter);
    speak(`Huruf ${item.letter}. ${item.word}`, {
      onEnd: () => {
        onSetActiveLetter((current) =>
          current === item.letter ? null : current
        );
      }
    });
  }

  function handleSelectCard(item) {
    stopAutoPlay();
    playClick();
    setSpotlightItem(item);
    speakLetterItem(item);
  }

  function startAutoPlay() {
    if (autoPlayRef.current) {
      stopAutoPlay();
      return;
    }

    const list = filteredAlphabet;
    if (!list.length) return;

    autoPlayRef.current = true;
    setAutoPlaying(true);
    setSpotlightItem(null);

    const playAtIndex = (idx) => {
      if (!autoPlayRef.current || idx >= list.length) {
        stopAutoPlay();
        return;
      }

      const item = list[idx];
      onSetActiveLetter(item.letter);
      onMarkLearned(item.letter);

      speak(`Huruf ${item.letter}, ${item.word}`, {
        onEnd: () => {
          if (!autoPlayRef.current) return;
          timerRef.current = setTimeout(() => {
            playAtIndex(idx + 1);
          }, 350);
        }
      });
    };

    playAtIndex(0);
  }

  function stepSpotlight(direction) {
    if (!spotlightItem) return;
    playClick();
    const currentIndex = filteredAlphabet.findIndex(
      (item) => item.letter === spotlightItem.letter
    );
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredAlphabet.length) %
      filteredAlphabet.length;
    const nextItem = filteredAlphabet[nextIndex];
    setSpotlightItem(nextItem);
    speakLetterItem(nextItem);
  }

  return (
    <section className="section alphabet-page">
      <div className="top-nav-row">
        <button
          type="button"
          className="back-button"
          onClick={() => {
            stopAutoPlay();
            onGoHome();
          }}
        >
          ← Kembali ke Menu
        </button>

        <div className="learned-pill">
          ✅ {learnedLetters.length} / {ALPHABET.length} Huruf Dikenal
        </div>
      </div>

      <div className="section-heading center-heading">
        <h1>🔤 Ayo Kenali Huruf!</h1>
        <p>
          Ketuk kartu huruf untuk melihat kartu pintar, suku kata, dan
          mendengarkan suaranya.
        </p>
      </div>

      <div className="alphabet-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Filter jenis huruf">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => handleFilterChange("all")}
          >
            Semua ({ALPHABET.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "vowel"}
            className={`filter-tab ${filter === "vowel" ? "active" : ""}`}
            onClick={() => handleFilterChange("vowel")}
          >
            Vokal (5)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "consonant"}
            className={`filter-tab ${filter === "consonant" ? "active" : ""}`}
            onClick={() => handleFilterChange("consonant")}
          >
            Konsonan (21)
          </button>
        </div>

        <button
          type="button"
          className={`autoplay-button ${autoPlaying ? "is-playing" : ""}`}
          onClick={startAutoPlay}
        >
          {autoPlaying ? "⏹️ Hentikan Bacaan" : "🎵 Baca Berurutan"}
        </button>
      </div>

      <AlphabetGrid
        items={filteredAlphabet}
        detailed
        learnedLetters={learnedLetters}
        activeLetter={activeLetter}
        onSelectLetter={handleSelectCard}
      />

      {spotlightItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-title"
          onClick={() => setSpotlightItem(null)}
        >
          <div
            className="modal-card spotlight-modal"
            style={{ "--card-accent": spotlightItem.accent }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <span
                className={`type-badge ${
                  spotlightItem.isVowel ? "vowel" : "consonant"
                }`}
              >
                {spotlightItem.isVowel ? "✨ Huruf Vokal" : "🔤 Huruf Konsonan"}
              </span>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSpotlightItem(null)}
                aria-label="Tutup kartu huruf"
              >
                ✕
              </button>
            </div>

            <div className="spotlight-letters" id="spotlight-title">
              <span className="spotlight-upper">{spotlightItem.letter}</span>
              <span className="spotlight-lower">
                {spotlightItem.letter.toLowerCase()}
              </span>
            </div>

            <div className="spotlight-emoji" aria-hidden="true">
              {spotlightItem.emoji}
            </div>

            <div className="spotlight-word">{spotlightItem.word}</div>

            <div className="syllable-row" aria-label="Suku kata">
              {spotlightItem.syllables.map((syl, idx) => (
                <span key={`${syl}-${idx}`} className="syllable-chip">
                  {syl}
                </span>
              ))}
            </div>

            <div className="spotlight-audio-actions">
              <button
                type="button"
                className="primary-button"
                onClick={() => speakLetterItem(spotlightItem)}
              >
                🔊 Ucapkan Lagi
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  speak(
                    `${spotlightItem.syllables.join(" ... ")}. ${spotlightItem.word}`,
                    { rate: 0.78 }
                  )
                }
              >
                🗣️ Eja Suku Kata
              </button>
            </div>

            <div className="spotlight-nav">
              <button
                type="button"
                className="nav-step-button"
                onClick={() => stepSpotlight(-1)}
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                className="nav-step-button"
                onClick={() => stepSpotlight(1)}
              >
                Berikutnya →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
