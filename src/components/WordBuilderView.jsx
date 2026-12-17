import { useEffect, useState } from "react";
import { ALPHABET, shuffle } from "../data/alphabet";
import { playClick, playCorrect, playWrong, speak } from "../utils/sound";

function buildTilesForWord(word) {
  const letters = word.split("");
  const extraCandidates = shuffle(
    ALPHABET.map((a) => a.letter).filter((l) => !letters.includes(l))
  ).slice(0, 2);

  return shuffle([...letters, ...extraCandidates]).map((letter, idx) => ({
    id: `${word}-${idx}-${letter}`,
    letter
  }));
}

export default function WordBuilderView({
  words,
  onCompleteGame,
  onGoHome
}) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [tiles, setTiles] = useState(() => buildTilesForWord(words[0].word));
  const [slots, setSlots] = useState(() => Array(words[0].word.length).fill(null));
  const [status, setStatus] = useState(""); // "" | "correct" | "wrong" | "revealed"
  const [usedHint, setUsedHint] = useState(false);

  const currentItem = words[round];

  useEffect(() => {
    if (!currentItem) return;
    const timer = setTimeout(() => {
      speak(`Susun kata ${currentItem.label}`, { rate: 0.85 });
    }, 280);
    return () => clearTimeout(timer);
  }, [currentItem]);

  function resetRoundState(nextWord) {
    setTiles(buildTilesForWord(nextWord));
    setSlots(Array(nextWord.length).fill(null));
    setStatus("");
    setUsedHint(false);
  }

  function handleTileTap(tile) {
    if (status === "correct" || status === "revealed") return;

    const alreadyUsed = slots.some((s) => s && s.id === tile.id);
    if (alreadyUsed) return;

    const emptyIndex = slots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;

    playClick();
    const nextSlots = [...slots];
    nextSlots[emptyIndex] = tile;
    setSlots(nextSlots);

    if (nextSlots.every((s) => s !== null)) {
      const spelled = nextSlots.map((s) => s.letter).join("");
      if (spelled === currentItem.word) {
        setStatus("correct");
        setScore((prev) => prev + (usedHint ? 5 : 10));
        setStars((prev) => prev + 1);
        playCorrect();
        speak(`Hebat! Ini kata ${currentItem.label}!`);
      } else {
        setStatus("wrong");
        playWrong();
        speak("Hampir tepat! Coba tukar hurufnya ya.");
      }
    } else {
      setStatus("");
    }
  }

  function handleSlotTap(index) {
    if (status === "correct" || status === "revealed") return;
    if (!slots[index]) return;

    playClick();
    const nextSlots = [...slots];
    nextSlots[index] = null;
    setSlots(nextSlots);
    setStatus("");
  }

  function handleClear() {
    if (status === "correct" || status === "revealed") return;
    playClick();
    setSlots(Array(currentItem.word.length).fill(null));
    setStatus("");
  }

  function handleHint() {
    if (status === "correct" || status === "revealed") return;

    const targetIndex = slots.findIndex(
      (slot, idx) => !slot || slot.letter !== currentItem.word[idx]
    );
    if (targetIndex === -1) return;

    const neededLetter = currentItem.word[targetIndex];
    const usedIds = new Set(
      slots
        .map((s, idx) => (idx === targetIndex ? null : s?.id))
        .filter(Boolean)
    );

    let candidateTile = tiles.find(
      (t) => t.letter === neededLetter && !usedIds.has(t.id)
    );

    // If needed letter is currently sitting in a wrong slot, free it
    let nextSlots = [...slots];
    if (!candidateTile) {
      const wrongHolderIdx = nextSlots.findIndex(
        (s, idx) =>
          s && s.letter === neededLetter && currentItem.word[idx] !== neededLetter
      );
      if (wrongHolderIdx !== -1) {
        candidateTile = nextSlots[wrongHolderIdx];
        nextSlots[wrongHolderIdx] = null;
      }
    }

    if (!candidateTile) return;

    playClick();
    nextSlots[targetIndex] = candidateTile;
    setSlots(nextSlots);
    setUsedHint(true);

    if (nextSlots.every((s) => s !== null)) {
      const spelled = nextSlots.map((s) => s.letter).join("");
      if (spelled === currentItem.word) {
        setStatus("correct");
        setScore((prev) => prev + 5);
        setStars((prev) => prev + 1);
        playCorrect();
        speak(`Hebat! Ini kata ${currentItem.label}!`);
      } else {
        setStatus("wrong");
      }
    } else {
      setStatus("");
    }
  }

  function handleRevealAnswer() {
    playClick();
    const used = new Set();
    const perfectSlots = currentItem.word.split("").map((char) => {
      const match = tiles.find((t) => t.letter === char && !used.has(t.id));
      if (match) used.add(match.id);
      return match;
    });
    setSlots(perfectSlots);
    setStatus("revealed");
    speak(`Kata ini adalah ${currentItem.label}`);
  }

  function handleNext() {
    if (round === words.length - 1) {
      onCompleteGame(score, stars, words.length);
      return;
    }
    const nextRound = round + 1;
    setRound(nextRound);
    resetRoundState(words[nextRound].word);
  }

  const usedTileIds = new Set(slots.filter(Boolean).map((s) => s.id));

  return (
    <section className="quiz-container">
      <div className="top-nav-row">
        <button type="button" className="back-button" onClick={onGoHome}>
          ← Kembali ke Menu
        </button>

        <div className="learned-pill">⭐ {stars} Bintang</div>
      </div>

      <div className="quiz-card">
        <div className="quiz-top">
          <span className="quiz-title-chip">
            <span className="quiz-icon" aria-hidden="true">
              🪄
            </span>
            <span>Susun Kata</span>
          </span>

          <span className="quiz-number">
            Kata {round + 1} dari {words.length}
          </span>
        </div>

        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((round + 1) / words.length) * 100}%` }}
          />
        </div>

        <p className="question-description">
          Ketuk huruf di bawah untuk menyusun nama benda ini!
        </p>

        <div className="question-object spell-object">
          <span aria-hidden="true">{currentItem.emoji}</span>
          <small>{currentItem.hint}</small>
        </div>

        <button
          type="button"
          className="speak-prompt-button"
          onClick={() => speak(currentItem.label, { rate: 0.85 })}
        >
          🔊 Dengarkan Kata
        </button>

        <div
          className={`word-slots ${
            status === "correct"
              ? "is-correct"
              : status === "wrong"
              ? "is-wrong"
              : ""
          }`}
          aria-label="Kotak susunan huruf"
        >
          {slots.map((slot, idx) => (
            <button
              type="button"
              key={idx}
              className={`word-slot ${slot ? "filled" : "empty"}`}
              onClick={() => handleSlotTap(idx)}
              disabled={!slot || status === "correct" || status === "revealed"}
              aria-label={
                slot ? `Hapus huruf ${slot.letter}` : `Kotak kosong ${idx + 1}`
              }
            >
              {slot ? slot.letter : ""}
            </button>
          ))}
        </div>

        <div className="letter-tray" aria-label="Pilihan huruf">
          {tiles.map((tile) => {
            const isUsed = usedTileIds.has(tile.id);
            return (
              <button
                type="button"
                key={tile.id}
                className={`tray-tile ${isUsed ? "used" : ""}`}
                onClick={() => handleTileTap(tile)}
                disabled={
                  isUsed || status === "correct" || status === "revealed"
                }
              >
                {tile.letter}
              </button>
            );
          })}
        </div>

        {status !== "correct" && status !== "revealed" && (
          <div className="spell-tools">
            <button
              type="button"
              className="secondary-button compact-btn"
              onClick={handleHint}
            >
              💡 Bantuan Huruf
            </button>
            <button
              type="button"
              className="secondary-button compact-btn"
              onClick={handleClear}
            >
              🔄 Ulangi
            </button>
            {status === "wrong" && (
              <button
                type="button"
                className="secondary-button compact-btn"
                onClick={handleRevealAnswer}
              >
                👀 Lihat Jawaban
              </button>
            )}
          </div>
        )}

        {status === "wrong" && (
          <div className="feedback-box wrong" role="status">
            <h2>🤔 Hampir Tepat!</h2>
            <p>Ketuk huruf di kotak atas untuk menukar atau hapus hurufnya.</p>
          </div>
        )}

        {(status === "correct" || status === "revealed") && (
          <div
            className={`feedback-box ${
              status === "correct" ? "correct" : "wrong"
            }`}
            role="status"
          >
            {status === "correct" ? (
              <>
                <h2>🎉 Pintar Sekali!</h2>
                <p>
                  Kamu berhasil menyusun kata <strong>{currentItem.word}</strong>!
                </p>
              </>
            ) : (
              <>
                <h2>📖 Ini Jawabannya</h2>
                <p>
                  Nama benda ini adalah <strong>{currentItem.word}</strong>. Ayo
                  lanjut ke kata berikutnya!
                </p>
              </>
            )}

            <button
              type="button"
              className="primary-button next-button"
              onClick={handleNext}
            >
              {round === words.length - 1
                ? "Lihat Hasil 🏆"
                : "Kata Berikutnya ➜"}
            </button>
          </div>
        )}

        <div className="quiz-footer">
          <span>🏆 Skor: {score} Poin</span>
          <span>💡 Ketuk kotak terisi untuk menghapus huruf</span>
        </div>
      </div>
    </section>
  );
}
