import "./index.css";
const YouLoss = (props) => {
  const { onPlayAgain } = props;

  const playAgain = () => {
    onPlayAgain();
  };

  return (
    <div className="card-container">
      <img
        className="lose-img"
        alt="lose-img"
        src="https://png.pngtree.com/png-clipart/20231122/original/pngtree-you-lose-stamp-photo-png-image_13687942.png"
      />

      <button className="button" onClick={playAgain}>
        Play Again
      </button>
    </div>
  );
};

export default YouLoss;
