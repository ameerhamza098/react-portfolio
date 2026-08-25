import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import "./Navbar.css";

function Navbar() {

    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <nav className={`navbar ${theme}`}>

            <h2>Ameer Portfolio</h2>

            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <button
                onClick={() =>
                    setTheme(theme === "light" ? "dark" : "light")
                }
            >
                {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>

        </nav>
    );
}

export default Navbar;