import type { Actions, PageServerLoad } from './$types';
import { api } from '#lib/server/api.ts';
import { LENGTH_LABELS, MOTIVATION_LABELS, type ReadingProfile } from '#lib/types.ts';
import { error, fail, redirect } from '@sveltejs/kit';

const LANGUAGE_LEVELS: ReadingProfile['languageLevel'][] = ['A2', 'B1', 'B2', 'C1'];

//Narrows a form value to one of the allowed values, or undefined
function oneOf<T extends string>(value: FormDataEntryValue | null, allowed: readonly T[]) {
    return allowed.find((a) => a === value);
}

export const load: PageServerLoad = async ({ fetch, locals }) => {
    if (!locals.user) {
        throw redirect(307, '/inloggen');
    }
    const client = api(fetch);

    const { data: tags, response } = await client.GET('/books/genres');
    if (!tags) error(response.status, response.statusText);

    //No profile yet (404) or not logged in: the page shows an empty form and creates a new profile
    const { data: readingList = null } = await client.GET('/reading-profile');

    return {
        tags,
        readingList
    };
};

//Create and update send the same body, only the HTTP method differs
async function saveProfile(
    request: Request,
    fetch: typeof globalThis.fetch,
    method: 'POST' | 'PUT'
) {
    const data = await request.formData();
    const languageLevel = oneOf(data.get('languageLevel'), LANGUAGE_LEVELS);
    const length = oneOf(
        data.get('length'),
        Object.keys(LENGTH_LABELS) as ReadingProfile['length'][]
    );
    const ReadingMotivation = oneOf(
        data.get('ReadingMotivation'),
        Object.keys(MOTIVATION_LABELS) as ReadingProfile['ReadingMotivation'][]
    );
    const genre = data.getAll('genre').filter((g) => typeof g === 'string');

    if (!languageLevel || !length || !ReadingMotivation) {
        return fail(400, { error: 'Vul alle verplichte velden in.' });
    }
    if (genre.length === 0) {
        return fail(400, { error: 'Kies minstens één thema.' });
    }

    //The body is type-checked against the backend's schema for this route
    const profile: ReadingProfile = { languageLevel, genre, length, ReadingMotivation };
    const client = api(fetch);
    const { error: apiError, response } =
        method === 'POST'
            ? await client.POST('/reading-profile', { body: profile })
            : await client.PUT('/reading-profile', { body: profile });
    if (apiError)
        return fail(response.status, { error: 'Je leesprofiel kon niet worden opgeslagen.' });

    //Returning a plain object makes SvelteKit respond with 200, the page handles the redirect after showing a message
    return { success: true };
}

export const actions = {
    create: async ({ request, fetch }) => saveProfile(request, fetch, 'POST'),
    update: async ({ request, fetch }) => saveProfile(request, fetch, 'PUT')
} satisfies Actions;
