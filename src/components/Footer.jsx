import './Footer.css'

function Footer() {
    return (
        <footer className="footer-section">
            <div className="container text-container">
                <p>
                    &copy; {new Date().getFullYear()} TinyURL. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;