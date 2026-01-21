type GqlError = { message: string };
type GqlResponse<T> = { data?: T; errors?: GqlError[] };

export async function gqlFetchClient<TData, TVars extends Record<string, unknown> | undefined = undefined>(
    query: string,
    variables?: TVars,
    accessToken?: string | null
): Promise<TData> {
    const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
        },
        body: JSON.stringify({ query, variables }),
        cache: 'no-store'
    });

    const json = (await res.json()) as GqlResponse<TData>;
    if (!res.ok || json.errors?.length) {
        throw new Error(json.errors?.[0]?.message ?? `GraphQL request failed (${res.status})`);
    }
    if (!json.data) throw new Error('GraphQL response has no data.');
    return json.data;
}
