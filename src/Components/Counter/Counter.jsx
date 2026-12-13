import './Counter.css'

function Counter() {


    return (
        <>
            <aside>
                <div className="countertext">
                    <p>Iš viso: </p><hr />
                    <p>Atidaryta: </p><hr />
                    <p>Liko: </p><hr />
                </div>
                <button>Pradėti iš naujo</button>
            </aside>
        </>
    )
}

export default Counter