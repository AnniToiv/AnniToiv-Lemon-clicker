import { useState } from 'react'

import Header from './components/Header'

import Booster from './components/Booster'

import Balance from './components/Balance'

import Lemon from './components/Lemon'

import './App.css'

function App() {
    // Luodaan tilamuuttuja, jossa tallennetaan napautusten määrä.
  const [clicks, setClicks] = useState(0)
    const handleClick = () => {
    // Kasvatetaan napautusten määrää yhdellä.
    setClicks(clicks + 1)
  }

  return (
    <>
      <div>
        <Header>lemon clicker</Header>
        <Lemon onClick={handleClick} />
        <Balance total={clicks} />
        <Lemon />
        <Booster value="3.2" />
      </div>  
    </>
  )
}

export default App