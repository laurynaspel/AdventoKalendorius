import './Counter.css'

function Counter({ cards, reset }) {

    return (
        <>
            <aside>
                <div className="countertext">
                    <p>Iš viso: <span>{cards.length}</span></p><hr />
                    <p>Atidaryta: <span>{cards.filter(card => card.status).length}</span></p><hr />
                    <p>Liko: <span>{cards.filter(card => !card.status).length}</span></p>
                </div>
                <button onClick={reset}>Pradėti iš naujo</button>
            </aside>
        </>
    )
}

export default Counter