import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import FirstComponent from './components/FirstComponent'
import Card from './components/Card'
import MainGoal from './components/MainGoal'
import {userData, objectivos} from './data/ourData'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <FirstComponent/>
     <MainGoal texto={objectivos[0]}/>
     <MainGoal texto={objectivos[1]}/>
     <MainGoal texto={objectivos[2]}/>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Vamos começar React em SD</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
<Card {...userData}/>
        <Card firstName="Bruno" title="Coordenador"/>
          <Card firstName="António" title="Formador"/>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
