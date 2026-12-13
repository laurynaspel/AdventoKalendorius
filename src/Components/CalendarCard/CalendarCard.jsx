import './CalendarCard.css'

function CalendarCard({ card, onOpen }) {
    return (
        <button
            className={`card ${card.status ? "open" : "closed"}`}
            onClick={() => onOpen(card.id)}
            disabled={card.status}
        >
            {card.status ? (
                <>
                    <p className="cardid">{card.id}</p>
                    <p className="cardtext">{card.linkejimai}</p>
                    <img src={card.img} alt="" className="cardimg" />
                </>
            ) : (
                <p className="cardid">{card.id}</p>
            )}
        </button>
    )
}

export default CalendarCard