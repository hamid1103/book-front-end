// The API types are generated from the backend's OpenAPI spec, don't write them by hand here.
// After changing a backend route: `npm run gen:openapi` in fastify-backend, then `npm run gen:api` here.
import type { components, paths } from '#lib/api.d.ts';

type Schemas = components['schemas'];
// JSON body of a backend response, e.g. ApiResponse<'/teachers', 'get'>
type ApiResponse<
    P extends keyof paths,
    M extends 'get' | 'post' | 'put' | 'patch' | 'delete',
    S extends number | '2XX' = 200
> = paths[P][M] extends { responses: Record<S, { content: { 'application/json': infer T } }> }
    ? T
    : never;

// JSON body a backend route accepts, e.g. ApiRequestBody<'/reading-profile', 'post'>
type ApiRequestBody<
    P extends keyof paths,
    M extends 'post' | 'put' | 'patch' | 'delete'
> = paths[P][M] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

export type Book = Schemas['Book'] & {
    // Only set on books coming from /advice
    motivation?: string;
};

export type ReadingStatus = ApiResponse<'/readinglist', 'patch', '2XX'>['status'][string];

// Response of the backend /readinglist routes. `book` holds ids when onlyId=true, full books otherwise
export type ReadingList<T extends string | Book = string> = {
    userID: string;
    book: T[];
    // Book id -> status, every book on the list has an entry
    status: Record<string, ReadingStatus>;
};

export const READING_STATUS_LABELS: Record<ReadingStatus, string> = {
    NotRead: 'Nog niet gelezen',
    Reading: 'Bezig',
    Read: 'Gelezen'
};

// The editable fields of a reading profile (what POST/PUT /reading-profile accept).
// The stored profile the backend returns is Schemas['ReadingProfile'] and also has _id and userID
export type ReadingProfile = ApiRequestBody<'/reading-profile', 'post'>;

export const MOTIVATION_LABELS: Record<ReadingProfile['ReadingMotivation'], string> = {
    ForSchool: 'Voor school',
    ForPleasure: 'Voor de lol',
    LanguageDevelopment: 'Taalontwikkeling'
};

export const LENGTH_LABELS: Record<ReadingProfile['length'], string> = {
    Short: 'Kort',
    Medium: 'Middel',
    Long: 'Lang'
};

// Response of the backend GET /teachers, linked is true when the logged in student is linked to them
export type Teacher = ApiResponse<'/teachers', 'get'>[number];

// Response of the backend GET /students, readingProfile is null when profileOnly=false and none was filled in
export type Student = ApiResponse<'/students', 'get'>[number];

export type Role = Account['role'];

// Response of the backend GET /users (admin only), role is lowercase like in /me
export type Account = ApiResponse<'/users', 'get'>[number];
