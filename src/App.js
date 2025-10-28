// https://www.top10000words.com/english/top-10000-english-words
// https://www.top10000words.com/italian/top-10000-italian-words
// https://www.top10000words.com/french/top-10000-french-words

import { useState } from 'react'

import italianWords from "./constants/ItalianWords"
import enlishWords from "./constants/EnglishWords"
import frenchWords from "./constants/FrenchWords"

import TopBar from './TopBar';
import Game from './Game';
import Form from './Form';
import StartPage from './StartPage';

import './App.css'

const App = () => {
  const [starting, setStarting] = useState(false);
  const [result, setResult] = useState();
  const [found, setFound] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("info");
  const [restartKey, setRestartKey] = useState(0);
  const [language, setLanguage] = useState('it');
  const gameStyle = {
    translate: "0 " + (starting ? "0" : "-50vh"),
    transition: "translate .6s linear",
    paddingTop: "20px",
    marginLeft: "0",
    flex: "1"
  }
  const handleStart = async () => {
    const wordLists = {
      it: italianWords,
      en: enlishWords,
      fr: frenchWords
    }[language];
    const index = Math.floor(Math.random()*wordLists.length);
    console.log(wordLists[index])
    setResult(wordLists[index]);
    setStarting(true);
  }
  const openForm = (type) => {
    setShowForm(true);
    setFormType(type);
  }
  const confirmRestart = () => {
    setRestartKey(prevKey => prevKey + 1);
    setStarting(false);
  }
  const closeForm = () => {
    setShowForm(false);
  }
  return (
    <div className='App' style={{textAlign: "center", minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column"}}>
      <TopBar openForm={openForm} starting={starting} found={found} confirmRestart={confirmRestart} />
      <div style={{position: "relative", flex: "1", "display": "flex", "flexDirection": "column"}}>
        <Game style={gameStyle} result={result} found={found} setFound={setFound} restartKey={restartKey} language={language} />
        <StartPage starting={starting} handleStart={handleStart} language={language} setLanguage={setLanguage} />
      </div>
      {showForm && <Form onConfirm={confirmRestart} onClose={closeForm} result={result} type={formType} />}
    </div>
  );
}

export default App