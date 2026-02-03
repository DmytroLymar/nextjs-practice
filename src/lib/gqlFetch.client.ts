type GqlError = { message: string };
type GqlResponse<T> = { data?: T; errors?: GqlError[] };

export async function gqlFetchClient<TData, TVars extends Record<string, unknown> | undefined = undefined>(
    query: string,
    variables?: TVars
): Promise<TData> {
    const res = await fetch('/api/graphql', {
        method: 'POST',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query, variables })
    });

    const json = (await res.json()) as GqlResponse<TData>;

    if (!res.ok || json.errors?.length) {
        const msg = json.errors?.[0]?.message ?? `GraphQL request failed (${res.status})`;
        throw new Error(msg);
    }

    if (!json.data) throw new Error('GraphQL response has no data');
    return json.data;
}
