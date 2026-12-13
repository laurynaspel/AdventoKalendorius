import { useState } from "react"
import CalendarCard from "../CalendarCard/CalendarCard"
import data from "../../data/data.js"
import './Calendar.css'


function Calendar() {
    const [cards, setCards] = useState(data)

    const openCard = (id) => {
        setCards(prev =>
            prev.map(card => (card.id === id ? { ...card, status: true } : card))
        )
    }

    return (
        <>
            <main>

                {cards.map(card => (
                    <CalendarCard key={card.id} card={card} onOpen={openCard} />
                ))}
            </main>
        </>
    )
}

export default Calendar