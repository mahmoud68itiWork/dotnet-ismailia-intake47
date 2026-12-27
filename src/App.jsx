import { Fragment } from 'react';
import './App.css';

function App() {
  let name = "Ahmed"
  return (
    // <Fragment>
    <>
      <div className="App">
      <h1>hello from app comp</h1>
      <h2>hello ya: {name}</h2>
      <h2>{5+6*2}</h2>
      </div>
      <div>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
      <div>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
    </>
    // </Fragment>
  );
}

export default App;
