import items from './config/items.js'

import AppRouter from './components/AppRouter'

import { useState } from 'react'

import './App.css'

function App() {
  const [storeitems,setStoreitems] = useState(items) 
     // Luodaan tilamuuttuja, johon tallennetaan pelin laskennalliset tiedot.
  const [stats, setStats] = useState({clicks: 0, balance: 0, increase: 1, itemstobuy: 0})
   const handleClick = () => {
    // Tehdään kopio stats-tilamuuttujasta.
    let newstats = {...stats}
    // Kasvatetaan napautusten lukumäärää yhdellä.
    newstats.clicks = newstats.clicks + 1;
        // Kasvatetaan sitruunoiden määrää kasvatusarvolla.
    newstats.balance = newstats.balance + newstats.increase
    // Tallennetaan päivitetty stats-muuttuja.
    setStats(newstats); 
  }
  return (
    <AppRouter stats={stats} 
               storeitems={storeitems} 
               handleClick={handleClick} />
  )
}

export default App