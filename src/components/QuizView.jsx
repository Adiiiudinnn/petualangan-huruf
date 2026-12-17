import { useCallback, useEffect } from "react";
import { speak } from "../utils/sound";

export default function QuizView({
  currentGame,
  questions,
  round,
  selected,
  feedback,
  stars,
  streak,
  onChooseAnswer,
  onNextQuestion,
  onGoHome
}) {
  const currentQuestion = questions[round];

  const speakPrompt = useCallback(() => {
    if (!currentQuestion) return;

    if (currentGame.id === "vowel") {
      speak(`Huruf ${currentQuestion.letter}. Termasuk vokal atau konsonan?`);
    } else if (currentGame.id === "match") {
      speak(`Cari pasangan huruf kecil dari ${currentQuestion.letter}`);
    } else if (currentGame.id === "object") {
      speak(
        `Benda apakah ini? Huruf awalnya ${currentQuestion.letter}.`
      );
    } else if (currentGame.id === "listen") {
      speak(`Huruf ${currentQuestion.letter}`, { rate: 0.8 });
    }
  }, [currentGame.id, currentQuestion]);

  useEffect(() => {
    if (currentGame.id === "listen" && currentQuestion && !feedback) {
      const timer = setTimeout(() => {
        speak(`Pilih huruf ${currentQuestion.letter}`, { rate: 0.82 });
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [currentGame.id, currentQuestion, round, feedback]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!currentQuestion) return;

      if (!feedback && ["1", "2", "3", "4"].includes(event.key)) {
        const index = Number(event.key) - 1;
        const choice = currentQuestion.choices[index];
        if (choice) {
          onChooseAnswer(choice);
        }
      } else if (feedback && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        onNextQuestion();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentQuestion, feedback, onChooseAnswer, onNextQuestion]);

  if (!currentQuestion) return null;

  return (
    <section className="quiz-container">
      <div className="top-nav-row">
        <button type="button" className="back-button" onClick={onGoHome}>
          ← Kembali ke Menu
        </button>

        {streak >= 2 && (
          <div className="streak-pill" aria-live="polite">
            🔥 {streak} Benar Beruntun!
          </div>
        )}
      </div>

      <div className="quiz-card">
        <div className="quiz-top">
          <span className="quiz-title-chip">
            <span className="quiz-icon" aria-hidden="true">
              {currentGame.icon}
            </span>
            <span>{currentGame.title}</span>
          </span>

          <span className="quiz-number">
            Soal {round + 1} dari {questions.length}
          </span>
        </div>

        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{
              width: `${((round + 1) / questions.length) * 100}%`
            }}
          />
        </div>

        {currentGame.id === "vowel" && (
          <>
            <p className="question-description">
              Apakah huruf ini termasuk <strong>vokal</strong> atau{" "}
              <strong>konsonan</strong>?
            </p>
            <div className="question-letter">{currentQuestion.letter}</div>
            <button
              type="button"
              className="speak-prompt-button"
              onClick={speakPrompt}
            >
              🔊 Dengarkan Huruf
            </button>
          </>
        )}

        {currentGame.id === "match" && (
          <>
            <p className="question-description">
              Temukan pasangan huruf kecil yang benar!
            </p>
            <div className="question-letter">{currentQuestion.letter}</div>
            <button
              type="button"
              className="speak-prompt-button"
              onClick={speakPrompt}
            >
              🔊 Dengarkan Huruf
            </button>
          </>
        )}

        {currentGame.id === "object" && (
          <>
            <p className="question-description">
              Perhatikan gambar benda berikut! Apa nama bendanya?
            </p>
            <div className="question-object">
              <span aria-hidden="true">{currentQuestion.emoji}</span>
              <small>Huruf awal: {currentQuestion.letter}</small>
            </div>
            <button
              type="button"
              className="speak-prompt-button"
              onClick={speakPrompt}
            >
              🔊 Dengarkan Petunjuk
            </button>
          </>
        )}

        {currentGame.id === "listen" && (
          <>
            <p className="question-description">
              Dengarkan suaranya, lalu pilih kartu huruf yang tepat!
            </p>

            <button
              type="button"
              className="listen-card-button"
              onClick={speakPrompt}
            >
              <span className="listen-wave" aria-hidden="true">
                🔊
              </span>
              <strong>Ketuk untuk Mendengar</strong>
              <small>Ulangi suara huruf</small>
            </button>
          </>
        )}

        <div className="answer-grid">
          {currentQuestion.choices.map((choice, index) => {
            const isCorrect = choice === currentQuestion.answer;
            let className = "answer-button";

            if (feedback && isCorrect) {
              className += " answer-correct";
            } else if (feedback === "wrong" && selected === choice) {
              className += " answer-wrong";
            }

            return (
              <button
                type="button"
                key={`${choice}-${index}`}
                className={className}
                onClick={() => onChooseAnswer(choice)}
                disabled={Boolean(feedback)}
              >
                <span className="answer-number">{index + 1}</span>
                <span>{choice}</span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className={`feedback-box ${feedback}`} role="status">
            {feedback === "correct" ? (
              <>
                <h2>🎉 Yeay! Hebat Sekali!</h2>
                <p>
                  Jawaban <strong>{currentQuestion.answer}</strong> benar! Kamu
                  mendapatkan 10 poin dan 1 bintang.
                </p>
              </>
            ) : (
              <>
                <h2>💪 Tetap Semangat!</h2>
                <p>
                  Jawaban yang benar adalah:{" "}
                  <strong>{currentQuestion.answer}</strong>
                </p>
              </>
            )}

            <button
              type="button"
              className="primary-button next-button"
              onClick={onNextQuestion}
            >
              {round === questions.length - 1
                ? "Lihat Hasil 🏆"
                : "Soal Berikutnya ➜"}
            </button>
          </div>
        )}

        <div className="quiz-footer">
          <span>⭐ {stars} Bintang</span>
          <span>⌨️ Tekan 1–{currentQuestion.choices.length} untuk memilih</span>
        </div>
      </div>
    </section>
  );
}
