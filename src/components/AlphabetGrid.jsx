export default function AlphabetGrid({
  items,
  detailed = false,
  learnedLetters = [],
  activeLetter = null,
  onSelectLetter
}) {
  const learnedSet = new Set(learnedLetters);

  return (
    <div className="alphabet-grid">
      {items.map((item) => {
        const isLearned = learnedSet.has(item.letter);
        const isActive = activeLetter === item.letter;

        return (
          <button
            type="button"
            key={item.letter}
            className={[
              "letter-card",
              item.isVowel ? "is-vowel" : "",
              isLearned ? "is-learned" : "",
              isActive ? "is-speaking" : ""
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ "--card-accent": item.accent }}
            onClick={() => onSelectLetter(item)}
            aria-label={`Huruf ${item.letter}, ${item.word}`}
          >
            {isLearned && (
              <span className="learned-dot" title="Sudah dipelajari" aria-hidden="true">
                ✓
              </span>
            )}

            {detailed && item.isVowel && (
              <span className="vowel-mini-tag">Vokal</span>
            )}

            <strong>{item.letter}</strong>
            <span>{item.letter.toLowerCase()}</span>

            <div className="letter-emoji" aria-hidden="true">
              {item.emoji}
            </div>

            {detailed && <small>{item.word}</small>}
          </button>
        );
      })}
    </div>
  );
}
