import star from '/assets/star.svg'
import './Header.css'

function Header() {


    return (
        <>
            <header>
                <nav>
                    <div className="logo">
                        <img src={star} alt="star" />
                        <h4>Adventas</h4>
                    </div>
                    <p>24 dienos jaukumo</p>
                </nav>
            </header>
        </>
    )
}

export default Header