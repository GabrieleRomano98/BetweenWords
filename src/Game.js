import { useState, useEffect } from 'react'
import { commonStyle, buttonStyle, white, green, red } from './constants/common.js';
import Extreme from './Extreme';

const extremes = {
  it: { start: "abaco", end: "zuzzurellone" },
  en: { start: "aaron", end: "zyzzyva" },
  fr: { start: "abaisser", end: "zymotique" }
};



function Game(props) {
  const [input, setInput] = useState("");
  const [inputColor, setInputColor] = useState(["black"]);
  const [searching, setSearching] = useState(false);
  const [start, setStart] = useState(extremes[props.language].start);
  const [end, setEnd] = useState(extremes[props.language].end);
  const [flipped, setFlipped] = useState([false, false]);
  const [rotated, setRotated] = useState([false, false]);
  const [shaking, setShaking] = useState([false, false]);
  const [audioPlayed, setAudioPlayed] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setStart(extremes[props.language].start);
      setEnd(extremes[props.language].end);
      setInput("");
      setInputColor(["black"]);
      setFlipped([false, false]);
      setRotated([false, false]);
      props.setFound(false);
      setShaking([false, false]);
      setWordCount(0);
    }, 400);
  }, [props.restartKey, props.language, props.result]);
  
  const inputStyle = {
    ...commonStyle,
    padding: "2px 8px",
    textAlign: "center",
    color: inputColor[0],
    backgroundColor: inputColor[1],
    borderColor: "black",
    transition: "color .2s linear, background-color .2s linear",
    width: "250px",
    fontSize: "28px"
  };
  const formStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "20px"
  };
  const submitStyle = {
    ...buttonStyle,
    marginLeft: "10px"
  };
  const checkWord = async word => {
    const url = `https://freedictionaryapi.com/api/v1/entries/${props.language}/${word}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      return result.entries.length > 0;
    } catch (error) {
      console.error(error.message);
    }
  };
  const switchWord = () => {
    if(input.localeCompare(props.result) < 0) {
      setRotated(r => [!r[0], r[1]]);
      setTimeout(() => {
        setStart(input);
        setFlipped(f => [!f[0], f[1]]);
      }, 500);
    } else {
      setRotated(r => [r[0], !r[1]]);
      setTimeout(() => {
        setEnd(input);
        setFlipped(f => [f[0], !f[1]]);
      }, 500);
    }
  }
  const goodAnswer = () => {
    setInputColor(["black", green]);
    setTimeout(() => {
      setInputColor(["transparent", green]);
      setTimeout(() => {
        setInputColor(["black"]);
        setInput("");
      }, 200);
    }, 200);
  };
  const badAnswer = () => {
    setInputColor(["black", red]);
    setTimeout(() => {
      setInputColor(["black", red]);
      setTimeout(() => {
        setInputColor(["black"]);
        setShaking([false, false]);
      }, 200);
    }, 200);
  }
  const correctAnswer = () => {
    setInputColor([white, green]);
    props.setFound(true);
  }
  const reproduceAudio = (word) => {
    const lowerWord = word.toLowerCase();
    let audioFile = null;
    if (lowerWord.includes("sangennaro")) {
      audioFile = `${process.env.PUBLIC_URL}/parenti-di-san-gennaro-2015_qdXVgSsL.mp3`;
    } else if (lowerWord.includes("chinasong")) {
      audioFile = `${process.env.PUBLIC_URL}/chinagrow.mp3`;
    } else {
      return false;
    }
    if (audioFile && !audioPlayed) {
      const audio = new Audio(audioFile);
      audio.play().catch(error => console.error('Error playing audio:', error));
      setAudioPlayed(true);
      audio.onended = () => {
        setAudioPlayed(false);
      };
    }
    setInput("");
    return true;
  }

  const handleSubmit = async () => {
    if(input === "") return;
    if(reproduceAudio(input)) return;
    
    setWordCount(count => count + 1);
    
    if(input === props.result.toLowerCase()) {
      return correctAnswer();
    }
    const isStart = input.localeCompare(start) <= 0;
    const isEnd = input.localeCompare(end) >= 0;
    if(isStart || isEnd) {
      setShaking([isStart, isEnd]);
      return badAnswer(isStart, isEnd);
    }
    setSearching(true);
    const isValid = await checkWord(input);
    setSearching(false);
    if(isValid) {
      switchWord();
      goodAnswer();
    } else {
      badAnswer();
    }
  };
  const inputChange = e => !props.found && setInput(e.target.value.toLowerCase());
  
  const celebrationStyle = {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: '15',
    borderRadius: '10px'
  };
  
  const counterStyle = {
    textAlign: 'center',
    fontSize: '24px',
    margin: '10px 0',
    color: 'white'
  };
  
  return <div style={props.style}>
    <Extreme shaking={shaking[0]} label={start} flipped={flipped[0]} rotated={rotated[0]}/>
    <div style={formStyle}>
      <input type="text" style={inputStyle} value={input} onChange={inputChange} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
      <button style={submitStyle} onClick={handleSubmit}  disabled={false}>{searching ? "⏳" : "➤"}</button>  
    </div>
    <Extreme shaking={shaking[1]} label={end} flipped={flipped[1]} rotated={rotated[1]}/>
    <div style={counterStyle}>
      Words tried: {wordCount}
    </div>
    {props.found && (
      <div style={celebrationStyle}>
        <img 
          src="https://i.pinimg.com/originals/be/b6/92/beb692a6b5cf8d58b67868acfea92912.gif" 
          alt="Celebration!" 
          width="400" 
          height="400"
          style={{borderRadius: '10px'}}
        />
      </div>
    )}
  </div>
}

export default Game; 