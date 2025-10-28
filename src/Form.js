import { useState } from 'react'
import { red, white } from './constants/common.js';

function Form(props) {
  const [showResult, setShowResult] = useState(false);
  const restartTitle = "Restart Game";
  const infoTitle = "How to play";
  const restartMessage = "Are you sure you want to restart the game?";
  const infoMessage = "Your goal is to guess the secret word by entering words that are alphabetically between the given extremes.";
  const ResultMessage = () => <>The word was: <b>{props.result}</b></>;
  const formStyle = {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "20"
  };
  const contentStyle = {
    backgroundColor: white,
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
    textAlign: "center",
    minWidth: "300px",
    width: "80%"
  };
  const buttonStyle = {
    margin: "5px",
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  };
  const confirmStyle = {
    ...buttonStyle,
    backgroundColor: red,
    color: white
  };
  const cancelStyle = {
    ...buttonStyle,
    backgroundColor: "#ccc",
    color: "black"
  };
  const onClick = () => {
    props.onConfirm();
    setShowResult(true);
  }
  return (
    <div style={formStyle} onClick={props.onClose}>
      <div style={contentStyle} onClick={e => e.stopPropagation()}>
        <h3>{props.type === "info" ? infoTitle : restartTitle}</h3>
        <p>{
          props.type === "info" ? infoMessage :
          showResult? <ResultMessage /> : restartMessage
        }</p>
        <div>
          {!showResult && props.type === "restart" && <button style={confirmStyle} onClick={onClick}>Restart</button>}
          <button style={cancelStyle} onClick={props.onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default Form;