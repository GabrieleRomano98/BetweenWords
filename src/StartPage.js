import { useState } from 'react'
import { buttonStyle, white, green } from './constants/common.js';

function LanguageSelector(props) {
  const [isOpen, setIsOpen] = useState(false);

  const flagStyle = {
    width: "20px",
    height: "20px",
    borderStyle: "solid",
    borderRadius: "50%",
    borderWidth: "2px"
  };
  
  const languages = [
    { 
      code: 'it', 
      flag: <img src="https://cdn-icons-png.flaticon.com/512/197/197626.png" alt="Italy" style={flagStyle} />, 
    },
    { 
      code: 'en', 
      flag: <img src="https://cdn-icons-png.flaticon.com/512/197/197374.png" alt="UK" style={flagStyle} />, 
    },
    { 
      code: 'fr', 
      flag: <img src="https://cdn-icons-png.flaticon.com/512/197/197560.png" alt="France" style={flagStyle} />, 
    }
  ];
  
  const selectorStyle = {
    position: 'relative',
    display: 'inline-block',
    marginTop: '10px'
  };
  
  const buttonStyle = {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };
  
  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    left: '-60px',
    marginTop: '2px',
    minWidth: '120px',
    zIndex: '10',
    display: 'flex'
  };
  
  const optionStyle = {
    padding: '8px 12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };
  
  const selectedLang = languages.find(lang => lang.code === props.language);
  const selectLanguage = langCode => {
    props.setLanguage(langCode);
    setIsOpen(false);
  }
  
  return (
    <div style={selectorStyle}>
      <div style={buttonStyle} onClick={() => setIsOpen(!isOpen)}>
        <div>{selectedLang?.flag}</div>
        <span>{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && (
        <div style={dropdownStyle}>
          {languages.map(lang => (
            <div
              key={lang.code}
              style={optionStyle}
              onClick={() => selectLanguage(lang.code)}
            >
              <div>{lang.flag}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const StartPage = (props) => {
  const startStyle = {
    position: "absolute",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    translate: "0 " + (props.starting ? "-50vh" : "0"),
    transition: "translate .6s linear"
  }
  const startButtonStyle = {
    ...buttonStyle,
    borderRadius: "10px",
    marginLeft: "0",
    backgroundColor: green,
    color: white,
    width: "100px",
    height: "75px",
    borderStyle: "solid",
    borderColor: "black",
    alignContent: "center"
  }
  return <div style={startStyle} >
    <div style={startButtonStyle} starting={props.starting} onClick={props.handleStart}>Start Game</div>
    <LanguageSelector language={props.language} setLanguage={props.setLanguage} />
  </div>;
}

export default StartPage;