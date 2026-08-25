import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-text">

                <h1>
                    Hi, I'm Ameer 👋
                </h1>

                <h2>
                    Frontend Developer
                </h2>

                <p>
                    I build modern websites using HTML, CSS,
                    JavaScript and React.
                </p>

                <a href="#projects" className="hero-btn">
                    View Projects
                </a>

            </div>

            <div className="hero-image">

                <img
                    src="/images/hero.png"
                    alt="Ameer - Frontend Developer"
                />

            </div>

        </section>
    );
}

export default Hero;