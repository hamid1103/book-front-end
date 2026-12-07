import { BACKEND_URL } from '#lib/server/api.ts';
import type { PageServerLoad } from './$types';
import type { Book } from '#lib/types.ts';

export const load: PageServerLoad = async ({ fetch }) => {
    const advice = await fetch(BACKEND_URL + '/advice?amount=3');
    const adviceData: Book[] = advice.ok ? await advice.json() : [];
    return {
        advice: adviceData
    };
};
