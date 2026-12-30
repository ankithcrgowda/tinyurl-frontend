import {useState} from 'react';
import './UrlInput.css';

function UrlResult({shortUrl}) {

    const [copied, setCopied] = useState(false);
    const [error, setError] = useState('');
    const [tag, setTag] = useState('');
    const [saved, setSaved] = useState(false);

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

    const handleSaveTag = () => {
        const trimmedTag = tag.trim();

        if(!trimmedTag) {
            setSaved(false);
            return;
        }

        setTag(trimmedTag);
        setSaved(true);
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

            <div className="tag-section mt-4">
                <label htmlFor="url-tag" className="form-label fw-semibold">
                    Optional Tag
                </label>

                <input
                    id="url-tag"
                    type="text"
                    className="form-control"
                    placeholder="e.g. Learning, Work, Personal"
                    value={tag}
                    onChange={(event) => setTag(event.target.value)}
                    maxLength={100}
                />

                <small className="text-muted">
                    Add a label to help describe the URL.
                </small>

            </div>
            <button
                type="button"
                className={`btn ${saved ? 'btn-success' : 'btn-primary'} mt-3`}
                onClick={handleSaveTag}
            >
                {saved ? 'Saved' : 'Save'}
            </button>

            { error && (
                    <p className="text-danger mt-2" role="alert">
                        {error}
                    </p>
            )}
        </div>
    );
}

export default UrlResult;