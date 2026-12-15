import './Counter.css'

function Counter({ cards }) {

    return (
        <>
            <aside>
                <div className="countertext">
                    <p>Iš viso: {cards.length}</p><hr />
                    <p>Atidaryta: {cards.filter(card => card.status).length}</p><hr />
                    <p>Liko: {cards.filter(card => !card.status).length}</p>
                </div>
                <button onClick={reset}>Pradėti iš naujo</button>
            </aside>
        </>
    )
}

export default Counter