import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  /*const [dark, setDark] = useState(0);

  return (
    <div style={{
      backgroundColor: dark ? "#000000" : "#ffffff",
      color: dark ? "white" : "black",
      height: "100vh",
      textAlign: "center",
      paddingTop: "50px"
    }}>
      <h2>My React App</h2>
      <p>Welcome to my website!</p>
      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode "}
      </button>
    </div>
  );
}
*/

/*const [count, setCount] = useState(0);

return (
    <div>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <button onClick={() => setCount(count - 1)}>decrement</button>
      <p>Count: {count}</p>
    </div>
  )
}
*/
const [show, setShow] = useState(false);
return (
    <div>
      <button onClick={() => setShow(true)}>Display</button>
      <button onClick={() => setShow(false)}>Hide</button>
      {show &&(
        <p>Welcome to my website</p>
      )}
    </div>
  )
}


export default App;
