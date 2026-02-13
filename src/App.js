import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div>
      <AskPrompt/>
    </div>
  );
}

const AskPrompt = () =>{
  return (
    <div id="prompt">
      <div>
        <h3 id = "output">Will you be my valentine? ❤️</h3>
      </div>
      <div>
        <button id = "yes" className="valentine-button" onClick={yes}> Yes </button>
        <button id = "no" className="valentine-button" onClick={no}> No </button>
      </div>
    </div>
  );
}

const yes = () => {
  alert("Sweet, I knew you would click yes <3");
  alert("Btdubs we have reservations at 7pm Sat Feb 15th");
  alert("Look pretty and I'll pick you up at 6:30pm");
  alert("Happy Valentines Day my darling <3");
}

const no = () => {
  alert("Bro, not an option");
}

export default App;
