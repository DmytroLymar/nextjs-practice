import { headers } from 'next/headers';

type GqlError = { message: string };
type GqlResponse<T> = { data?: T; errors?: GqlError[] };

async function getBaseUrl(): Promise<string> {
    const h = await headers();

    const proto = h.get('x-forwarded-proto') ?? 'http';
    const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';

    return `${proto}://${host}`;
}

export async function gqlFetch<TData, TVars extends Record<string, unknown> | undefined = undefined>(
    query: string,
    variables?: TVars
): Promise<TData> {
    const baseUrl = await getBaseUrl();
    const url = new URL('/api/graphql', baseUrl);

    const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query, variables }),
        cache: 'no-store'
    });

    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
        const text = await res.text();
        throw new Error(
            `Expected JSON from ${url.toString()}, got "${contentType}". ` +
                `Status: ${res.status}. Body starts with: ${text.slice(0, 120)}`
        );
    }

    const json = (await res.json()) as GqlResponse<TData>;

    if (!res.ok || json.errors?.length) {
        const msg = json.errors?.[0]?.message ?? `GraphQL request failed (${res.status})`;
        throw new Error(msg);
    }

    if (!json.data) {
        throw new Error('GraphQL response has no data.');
    }

    return json.data;
}
