import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [name, setName] = useState('');
  return (
    <div>
      <h2>Welcome to React</h2>
      <img src="boat.jpg" alt="boat Image" />
      <a href="https://reactjs.org" target="_blank"/>

      <h2>Enter Your Name</h2>
      <input type="text"
        onChange={(e) => setName(e.target.value)}/>

      <p>Hello {name}</p>
    </div>
  )
}

export default App
