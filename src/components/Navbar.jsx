function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom">
            <div className="container py-2">
                <a className="navbar-brand fw-bold fs-4" href="/">
                    Tiny<span className="text-primary">URL</span>
                </a>

                <div className="ms-auto">
                    <a href="#about" className="text-decoration-none text-secondary">
                        About
                    </a>
                </div>
            </div>

        </nav>
    );
}

export default Navbar;