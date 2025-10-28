import { white, commonStyle } from './constants/common.js';

function Extreme(props) {
  const outerStyle = {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    transform: `scaleY(${props.flipped ? -1 : 1})`
  };
  const innerStyle = {
    ...commonStyle,
    borderWidth: "1px",
    fontSize: "28px",
    width: "350px",
    minWidth: "fit-content",
    padding: "7px",
    '--rotate-x': `${props.rotated ? 180 : 0}deg`,
    transform: `rotateX(${props.rotated ? 180 : 0}deg)`,
    transition: "transform 1s linear",
    backgroundColor: white,
    animation: `shake ${props.shaking ? 0.05 : 0}s ease-in-out infinite alternate`
  };
  return <div style={outerStyle}><div style={innerStyle}>{props.label}</div></div>
}

export default Extreme;