import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <p>
                © 2026 Ameer Hamza. All rights reserved.
            </p>

            <div className="footer-links">
                <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noreferrer"
                >
                    GitHub
                </a>

                <a
                    href="https://www.linkedin.com/in/yourusername"
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn
                </a>
            </div>

        </footer>
    );
}

export default Footer;