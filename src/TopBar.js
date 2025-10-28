
import { white } from './constants/common.js';

function TopBar(props) {
  const style = {
    backgroundColor: "#d65db1",
    borderRadius: "0 0 5px 5px",
    padding: "7px 20px",
    boxShadow: "0 2px 6px rgb(20 20 20 / 80%)",
    zIndex: "10",
    position: "relative",
    display: "flex",
    justifyContent: "space-between",
    color: white,
    alignItems: "center"
  };
  const iconStyle = {
    cursor: "pointer",
    padding: "5px",
    fontSize: "24px"
  };
  const handleRestart = () => {
    if(props.found) {
      return props.confirmRestart();
    }
    props.openForm("restart");
  }
  return <div style={style}>
    {props.starting ? <div style={iconStyle} onClick={handleRestart}>↻</div>
     : <div></div>}
    <div style={{ fontSize: '30px' }}>BetweenWords</div>
    <div style={iconStyle} onClick={() => props.openForm("info")}>?</div>
  </div>;
}

export default TopBar;