import CalendarCard from "../CalendarCard/CalendarCard"
import './Calendar.css'


function Calendar({cards, openCard}) {

    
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