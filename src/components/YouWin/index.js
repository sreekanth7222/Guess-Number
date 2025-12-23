import "./index.css";

const YouWin = (props) => {
  const { count, onPlayAgain } = props;
  let score = count * (2 * 100);
  score = ((score / 1400) * 100).toFixed(2);

  const playAgain = () => {
    onPlayAgain();
  };

  return (
    <div className="card-container">
      <img
        alt="win-img"
        className="win-img"
        src="https://img.freepik.com/premium-vector/comic-speech-bubbles-with-text-you-win-vintage-cartoon-illustration-symbol-sticker-tag-special-offer-label-advertising-badge-vector-stock-illustration_100456-2584.jpg"
      />
      <p className="score">Score = {score}</p>
      <button className="button" onClick={playAgain}>
        Play Again
      </button>
    </div>
  );
};

export default YouWin;
