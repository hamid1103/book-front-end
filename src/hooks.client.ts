import type { HandleClientError } from '@sveltejs/kit/hooks';

// Same as the server version, for unexpected errors during client-side navigation.
// SvelteKit 3 also sends error() calls here (kind 'app'), those are expected so they aren't logged.
// Returning nothing keeps SvelteKit's safe message
export const handleError: HandleClientError = ({ kind, error }) => {
    if (kind === 'unknown' || (kind === 'framework' && error.status !== 404)) console.error(error);
};
