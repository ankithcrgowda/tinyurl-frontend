export function validateUrl(value) {

    const trimmedUrl = value.trim();

    if(!trimmedUrl) {
        return 'Please enter a URL.';
    }

    try {
        const parsedUrl = new URL(trimmedUrl);

        if(!['http:', 'https:'].includes(parsedUrl.protocol)) {
            return 'Only HTTP and HTTPS urls are allowed.';
        }

        if(!parsedUrl.hostname.includes('.')) {
            return 'Please enter a valid URL.';
        }

        return null;
    } catch {
        return 'Please enter a valid URL.';
    }
}