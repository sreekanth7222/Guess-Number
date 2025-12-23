import { Component } from "react";

import YouWin from "../YouWin";
import YouLoss from "../YouLoss";

import "./index.css";

const n = Math.floor(Math.random() * 100);

class Home extends Component {
  state = {
    randomNum: n,
    guessNum: null,
    message: "",
    guessIsCorrect: false,
    userSubbmit: false,
    count: 7,
  };

  onPlayAgain = () => {
    this.setState({
      randomNum: n,
      guessNum: null,
      message: "",
      guessIsCorrect: false,
      userSubbmit: false,
      count: 7,
    });
  };

  onChangeValue = (event) => {
    this.setState({ guessNum: event.target.value });
  };

  onSubbmit = () => {
    const { guessNum, randomNum } = this.state;
    if (parseInt(guessNum) === randomNum) {
      this.setState({
        guessIsCorrect: true,
        message: "is Correct",
        userSubbmit: true,
      });
    } else {
      let mes = "";
      if (parseInt(guessNum) > randomNum) {
        mes = "Number is Greater then Random Number";
      } else {
        mes = "Number is Less Then Random Number";
      }

      this.setState((prevState) => ({
        count: prevState.count - 1,
        guessIsCorrect: false,
        message: mes,
        userSubbmit: true,
      }));
    }
  };

  render() {
    const { message, guessIsCorrect, guessNum, userSubbmit, count } =
      this.state;
    return (
      <div className="bg-container">
        {guessIsCorrect ? (
          <YouWin count={count} onPlayAgain={this.onPlayAgain} />
        ) : count === 0 ? (
          <YouLoss onPlayAgain={this.onPlayAgain} />
        ) : (
          <div className="card-container">
            <h1 className="heading">Guess the number Between 1 to 100</h1>

            {count > 1 ? (
              <p className="description">You have only {count} chances</p>
            ) : (
              <p className="description">You have only {count} chance</p>
            )}

            <p className="guess-number">?</p>
            <input
              className="guess-input"
              onChange={this.onChangeValue}
              type="text"
            />

            <button className="button" type="button" onClick={this.onSubbmit}>
              Subbmit
            </button>
            {guessNum === null ? null : userSubbmit ? (
              <p className="warning-msg"> {message} </p>
            ) : null}
          </div>
        )}
      </div>
    );
  }
}

export default Home;
