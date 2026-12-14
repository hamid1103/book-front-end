import { BACKEND_URL } from '$app/env/private';
import createClient from 'openapi-fetch';
import type { paths } from '#lib/api.d.ts';

// Default and validation live in src/env.ts; re-exported so routes keep importing it from here.
export { BACKEND_URL };

/**
 * Typed client for the fastify-backend. Paths, params, bodies and responses all come from
 * src/lib/api.d.ts, which is generated from the backend's OpenAPI spec (npm run gen:api).
 *
 * Pass SvelteKit's `fetch` from the load function/action, so handleFetch adds the auth token:
 *   const { data, error } = await api(fetch).GET('/books/genres');
 */
export const api = (fetch: typeof globalThis.fetch) =>
    createClient<paths>({ baseUrl: BACKEND_URL, fetch });
