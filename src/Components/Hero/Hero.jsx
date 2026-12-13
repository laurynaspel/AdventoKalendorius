import treebg from '/assets/treebg.png'
import treebg2 from '/assets/treebg2.png'
import './Hero.css'


function Hero() {


    return (
        <>
            <div className="hero">
                <div className="herotext">
                    <h1>Advento kalendorius</h1>
                    <h3>Kasdien atrask po šiltą palinkėjimą.</h3>
                </div>
                <div className="heroimg">

                    <img src={treebg2} alt="treebg2" />
                    <img src={treebg} alt="treebg" />
                </div>
            </div>
        </>
    )
}

export default Hero