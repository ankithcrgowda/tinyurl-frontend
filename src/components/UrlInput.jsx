import './UrlInput.css';

function UrlInput({ url, onUrlChange }) {

    return (
        <div className="url-input-wrapper">
            <input
                type="url"
                className="form-control form-control-lg"
                placeholder="Paste your loooooooong URL here.."
                value={url}
                onChange={(event) => onUrlChange(event.target.value)}
                aria-label="Enter the URL"
            />
        </div>
    );
}


export default UrlInput;