import {useState} from 'react';
import './Home.css';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import UrlInput from "../components/UrlInput";
import {validateUrl} from "../util/urlValidator";
// import UrlResult from '../components/UrlResult';

function Home() {
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    // const [shortUrl, setShortUrl] = useState('http://localhost:8081/Ab12Xy');

    const handleShorten = (event) => {
        event.preventDefault();

        const validationError = validateUrl(url);

        if (validationError) {
            setError(validationError);
            return;
        }

        setError('');
        setIsLoading(true);

        console.log('Valid URL:', url.trim());

        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    };

    return (
        <main className="home-page">
            <Navbar/>
            <section className="hero-section container text-center">
                <h1 className="hero-title">
                    Make your links <span>shorter.</span>
                </h1>
                <p className="hero-description">
                    Shorten long URLs into simple, shareable links.
                </p>

                <div className="mt-4">
                    <form
                        onSubmit={handleShorten}
                        className="url-form mt-4"
                    >
                        <UrlInput
                            url={url}
                            onUrlChange={(value) => {
                                setUrl(value);
                                setError('');
                            }}
                        />

                        {error && (
                            <p className="text-danger mt-2" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-md mt-3 px-4 fw-bold"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing' : 'Shorten'}
                        </button>
                    </form>

                    {/*<UrlResult shortUrl={shortUrl} />*/}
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

            <Footer/>
        </main>
    );
}

export default Home;