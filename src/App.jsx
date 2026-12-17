import './App.css'
import Header from './Components/Header/Header'
import Hero from './Components/Hero/Hero'
import Counter from './Components/Counter/Counter'
import Calendar from './Components/Calendar/Calendar'
import data from "./Data/data.js"

import { useState } from 'react'


function App() {
  const [cards, setCards] = useState(data);

  const openCard = (id) => {
    setCards(prev =>
      prev.map(card => (card.id === id ? { ...card, status: true } : card)
      )
    )
  }

  const reset = () => {
    setCards(prev =>
      prev.map(
        card => (card.status === true ? { ...card, status: false } : card)
      )
    )
  }

  return (
    <>
      <Header />
      <Hero />
      <Counter cards={cards} reset={reset} />
      <Calendar cards={cards} openCard={openCard} />
    </>
  )
}

export default App
