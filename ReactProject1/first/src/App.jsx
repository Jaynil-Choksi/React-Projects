import React,{ useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import confetti from 'canvas-confetti'

function App() {
  const [count, setCount] = useState(0)
  const [title, setTitle] = useState('My App')

  const celebrate = () => {

    setTitle("🎉Congratulations! Welcome Jaynil Screen🎉");
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    })
  }

  useEffect(() => {
    document.title = title;}, [title]);

  return (
    <>
       <h1>{title}</h1> 
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started :  {React.version}</h1>   
          {/* <button style={{ backgroundColor: 'grey', color: 'black', size: '36px', marginRight: "20px"}} onClick={() => setTitle('Welcome Jaynil Screen')}>Change Title</button>                         */}
          <button style={{ backgroundColor: 'grey', color: 'black', size: '36px' }} onClick={celebrate}>Celebrate</button>
        </div>        
      </section>

      <div className="ticks"></div>      

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
