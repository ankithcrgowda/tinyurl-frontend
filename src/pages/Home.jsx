import { useState } from 'react';
import './Home.css';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import UrlInput from "../components/UrlInput";

function Home() {
    const [url, setUrl] = useState('');

    return (
        <main className="home-page">
            <Navbar />
            <section className="hero-section container text-center">
                <h1 className="hero-title">
                    Make your links <span>shorter.</span>
                </h1>
                <p className="hero-description">
                    Shorten long URLs into simple, shareable links.
                </p>

                <div className="mt-4">
                    <UrlInput url={url} onUrlChange={setUrl} />
                </div>

                <div className="hero-placeholder">
                    <p>Simple. Fast. Reliable.</p>
                </div>
            </section>

            <section id="about" className="about-section container text-center">
                <h2>About TinyURL</h2>

                <p>
                    TinyURL makes sharing long web addresses easier.
                    Convert lengthy URLs into short, convenient links
                    that are easy to share.
                </p>
            </section>

            <Footer />
        </main>
    );
}

export default Home;