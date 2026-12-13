import { useState } from "react"
import CalendarCard from "../CalendarCard/CalendarCard"
import data from "../../data/data.js"

function Calendar() {
    const [cards, setCards] = useState(data)

    const openCard = (id) => {
        setCards(prev =>
            prev.map(card => (card.id === id ? { ...card, status: true } : card))
        )
    }

    return (
        <>
            {cards.map(card => (
                <CalendarCard key={card.id} card={card} onOpen={openCard} />
            ))}
        </>
    )
}

export default Calendar