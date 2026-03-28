
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './hompage/banner/Banner'
import Navbar from './hompage/navbar/Navbar'
import PlayerCard from './hompage/hero-section/PlayerCard'

const fetchFetures = async() => {
  const res = await fetch("/Player.json")
  return res.json();
}

function App() {
  
const fetchPromise = fetchFetures();
const [coin, setCount] = useState(50000)
  return (
    <>
      
    <Navbar coin={coin}></Navbar>
    <Banner></Banner>

    <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
    
    <PlayerCard fetchPromise={fetchPromise} setCount={setCount} coin={coin}></PlayerCard>
    </Suspense>
      
    </>
  )
}

export default App
