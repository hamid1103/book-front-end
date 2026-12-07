import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    BACKEND_URL: {
        description: 'Base URL of fastify-backend. Server-only.',
        schema: (value) => {
            const url = value || 'http://localhost:3000';
            if (!URL.canParse(url))
                throw new Error(`BACKEND_URL must be an absolute URL, got "${url}"`);
            return url.replace(/\/+$/, ''); // routes append "/path", avoid "//path"
        }
    }
});
