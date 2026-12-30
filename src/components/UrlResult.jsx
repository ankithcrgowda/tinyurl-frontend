import {useState} from 'react';
import './UrlInput.css';

function UrlResult({shortUrl}) {

    const [copied, setCopied] = useState(false);
    const [error, setError] = useState('');

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setError('');

            setTimeout(() => setCopied(false), 2000);
        } catch {
            setError('Unable to copy url. Please copy manually.');
            setCopied(false);
        }
    };

    return (
        <div className="url-result">
            <p className="mb-2 fw-semibold"> Your Short URL </p>
            <div className="d-flex gap-2 align-items-center">
                <input
                    type="text"
                    className="form-control"
                    value={shortUrl}
                    readOnly
                    aria-label="Short URL Generated!"
                />

                <button
                    type="button"
                    className={`btn ${copied ? 'btn-success' : 'btn-primary'}`}
                    onClick={handleCopy}
                >
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            {
                error && (
                    <p className="text-danger mt-2" role="alert">
                        {error}
                    </p>
                )}
        </div>
    );
}

export default UrlResult;