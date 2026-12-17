import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { ALPHABET, BADGES, GAMES, SPELL_WORDS, VOWELS, shuffle } from "./data/alphabet";
import {
  playBadge,
  playClick,
  playCorrect,
  playVictory,
  playWrong,
  setAudioMuted,
  speak,
  stopSpeaking
} from "./utils/sound";
import {
  DEFAULT_PROGRESS,
  evaluateNewBadges,
  loadProgress,
  saveProgress
} from "./utils/storage";
import Header from "./components/Header";
import HomeView from "./components/HomeView";
import AlphabetView from "./components/AlphabetView";
import QuizView from "./components/QuizView";
import WordBuilderView from "./components/WordBuilderView";
import ResultView from "./components/ResultView";
import BadgesModal from "./components/BadgesModal";

function createQuestions(game) {
  const selectedLetters = shuffle(ALPHABET).slice(0, 10);

  return selectedLetters.map((item) => {
    let choices = [];
    let answer = "";

    if (game === "vowel") {
      choices = ["Vokal", "Konsonan"];
      answer = VOWELS.includes(item.letter) ? "Vokal" : "Konsonan";
    } else if (game === "match") {
      answer = item.letter.toLowerCase();
      const wrongAnswers = shuffle(
        ALPHABET.filter((a) => a.letter !== item.letter).map((a) =>
          a.letter.toLowerCase()
        )
      ).slice(0, 3);
      choices = shuffle([answer, ...wrongAnswers]);
    } else if (game === "object") {
      answer = item.word;
      const wrongAnswers = shuffle(
        ALPHABET.filter((a) => a.letter !== item.letter).map((a) => a.word)
      ).slice(0, 3);
      choices = shuffle([answer, ...wrongAnswers]);
    } else if (game === "listen") {
      answer = item.letter;
      const wrongAnswers = shuffle(
        ALPHABET.filter((a) => a.letter !== item.letter).map((a) => a.letter)
      ).slice(0, 3);
      choices = shuffle([answer, ...wrongAnswers]);
    }

    return {
      ...item,
      choices,
      answer
    };
  });
}

export default function App() {
  const [progress, setProgress] = useState(() => {
    const loaded = loadProgress();
    setAudioMuted(loaded.muted);
    return loaded;
  });

  const [page, setPage] = useState("home");
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [spellWords, setSpellWords] = useState([]);
  const [spellSessionKey, setSpellSessionKey] = useState(0);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [finished, setFinished] = useState(false);
  const [resultMeta, setResultMeta] = useState({
    score: 0,
    stars: 0,
    total: 10,
    isNewBest: false,
    newlyUnlockedBadges: []
  });
  const [activeLetter, setActiveLetter] = useState(null);
  const [showBadges, setShowBadges] = useState(false);
  const [toastBadge, setToastBadge] = useState(null);

  useEffect(() => {
    saveProgress(progress);
    setAudioMuted(progress.muted);
  }, [progress]);

  useEffect(() => {
    if (!toastBadge) return;
    const timer = setTimeout(() => setToastBadge(null), 4000);
    return () => clearTimeout(timer);
  }, [toastBadge]);

  const markLetterLearned = useCallback((letter) => {
    setProgress((prev) => {
      if (prev.learnedLetters.includes(letter)) return prev;

      const updated = {
        ...prev,
        learnedLetters: [...prev.learnedLetters, letter]
      };

      const { unlockedBadges, newlyUnlocked } = evaluateNewBadges(updated);
      if (newlyUnlocked.length > 0) {
        playBadge();
        const badgeObj = BADGES.find((b) => b.id === newlyUnlocked[0]);
        if (badgeObj) setToastBadge(badgeObj);
      }

      return {
        ...updated,
        unlockedBadges
      };
    });
  }, []);

  const handleQuickSpeakLetter = useCallback(
    (item) => {
      playClick();
      setActiveLetter(item.letter);
      markLetterLearned(item.letter);
      speak(`Huruf ${item.letter}. ${item.word}`, {
        onEnd: () => {
          setActiveLetter((current) =>
            current === item.letter ? null : current
          );
        }
      });
    },
    [markLetterLearned]
  );

  const finalizeGame = useCallback(
    (finalScore, earnedStars, totalCount) => {
      const previousBest = progress.bestStars[page] || 0;
      const isNewBest = earnedStars > previousBest;

      const nextProgress = {
        ...progress,
        totalPoints: progress.totalPoints + finalScore,
        totalStars: progress.totalStars + earnedStars,
        gamesCompleted: progress.gamesCompleted + 1,
        bestStars: {
          ...progress.bestStars,
          [page]: Math.max(previousBest, earnedStars)
        }
      };

      const { unlockedBadges, newlyUnlocked } = evaluateNewBadges(nextProgress);

      setProgress({
        ...nextProgress,
        unlockedBadges
      });

      setResultMeta({
        score: finalScore,
        stars: earnedStars,
        total: totalCount,
        isNewBest,
        newlyUnlockedBadges: newlyUnlocked
      });

      setFinished(true);
      playVictory();
      speak("Selamat! Kamu berhasil menyelesaikan permainan!");
    },
    [page, progress]
  );

  function startGame(gameId) {
    stopSpeaking();
    playClick();
    setFinished(false);
    setSelected(null);
    setFeedback("");
    setActiveLetter(null);

    if (gameId === "alphabet") {
      setPage("alphabet");
      return;
    }

    if (gameId === "spell") {
      setPage("spell");
      setSpellWords(shuffle(SPELL_WORDS).slice(0, 8));
      setSpellSessionKey((k) => k + 1);
      return;
    }

    setPage(gameId);
    setScore(0);
    setStars(0);
    setStreak(0);
    setRound(0);
    setQuestions(createQuestions(gameId));

    if (gameId !== "listen") {
      speak("Ayo mulai permainan! Semangat belajar!");
    }
  }

  const chooseAnswer = useCallback(
    (choice) => {
      const currentQuestion = questions[round];
      if (feedback || !currentQuestion) return;

      setSelected(choice);

      if (choice === currentQuestion.answer) {
        setScore((prev) => prev + 10);
        setStars((prev) => prev + 1);
        setStreak((prev) => prev + 1);
        setFeedback("correct");
        playCorrect();
        speak("Hebat! Jawaban kamu benar!");
      } else {
        setStreak(0);
        setFeedback("wrong");
        playWrong();
        speak("Belum tepat. Tetap semangat ya!");
      }
    },
    [feedback, questions, round]
  );

  const nextQuestion = useCallback(() => {
    playClick();
    if (round === questions.length - 1) {
      finalizeGame(score, stars, questions.length);
      return;
    }

    setRound((prev) => prev + 1);
    setSelected(null);
    setFeedback("");
  }, [finalizeGame, questions.length, round, score, stars]);

  function goHome() {
    stopSpeaking();
    playClick();
    setPage("home");
    setFinished(false);
    setSelected(null);
    setFeedback("");
    setActiveLetter(null);
  }

  function toggleMute() {
    setProgress((prev) => {
      const nextMuted = !prev.muted;
      setAudioMuted(nextMuted);
      if (!nextMuted) {
        playClick();
      }
      return { ...prev, muted: nextMuted };
    });
  }

  function resetAllProgress() {
    playClick();
    setProgress({ ...DEFAULT_PROGRESS, muted: progress.muted });
  }

  const currentGame = GAMES.find((game) => game.id === page);
  const isQuizGame =
    currentGame && page !== "alphabet" && page !== "spell";

  return (
    <div className="app">
      <Header
        totalStars={progress.totalStars}
        totalPoints={progress.totalPoints}
        unlockedCount={progress.unlockedBadges.length}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onOpenBadges={() => {
          playClick();
          setShowBadges(true);
        }}
        onGoHome={goHome}
      />

      {toastBadge && (
        <div className="badge-toast" role="status" aria-live="polite">
          <span className="badge-toast-icon" aria-hidden="true">
            {toastBadge.icon}
          </span>
          <div>
            <strong>Stiker Baru Terbuka!</strong>
            <small>{toastBadge.title}</small>
          </div>
        </div>
      )}

      <main className="main-container">
        {page === "home" && (
          <HomeView
            progress={progress}
            activeLetter={activeLetter}
            onStartGame={startGame}
            onQuickSpeakLetter={handleQuickSpeakLetter}
            onOpenBadges={() => {
              playClick();
              setShowBadges(true);
            }}
          />
        )}

        {page === "alphabet" && (
          <AlphabetView
            learnedLetters={progress.learnedLetters}
            activeLetter={activeLetter}
            onMarkLearned={markLetterLearned}
            onSetActiveLetter={setActiveLetter}
            onGoHome={goHome}
          />
        )}

        {isQuizGame && !finished && (
          <QuizView
            currentGame={currentGame}
            questions={questions}
            round={round}
            selected={selected}
            feedback={feedback}
            stars={stars}
            streak={streak}
            onChooseAnswer={chooseAnswer}
            onNextQuestion={nextQuestion}
            onGoHome={goHome}
          />
        )}

        {page === "spell" && !finished && spellWords.length > 0 && (
          <WordBuilderView
            key={spellSessionKey}
            words={spellWords}
            onCompleteGame={finalizeGame}
            onGoHome={goHome}
          />
        )}

        {finished && currentGame && (
          <ResultView
            gameTitle={currentGame.title}
            score={resultMeta.score}
            stars={resultMeta.stars}
            totalQuestions={resultMeta.total}
            isNewBest={resultMeta.isNewBest}
            newlyUnlockedBadges={resultMeta.newlyUnlockedBadges}
            onPlayAgain={() => startGame(page)}
            onGoHome={goHome}
          />
        )}
      </main>

      <footer className="footer">
        <p>🌈 Petualangan Dunia Huruf</p>
        <small>Belajar Membaca & Mengenal Alfabet Jadi Menyenangkan! 💖</small>
      </footer>

      {showBadges && (
        <BadgesModal
          progress={progress}
          onClose={() => {
            playClick();
            setShowBadges(false);
          }}
          onResetProgress={resetAllProgress}
        />
      )}
    </div>
  );
}
