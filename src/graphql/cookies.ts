export type ParsedCookie = { name: string; value: string };

export function parseCookieHeader(cookieHeader: string | null): ParsedCookie[] {
    if (!cookieHeader) return [];

    return cookieHeader
        .split(';')
        .map((p) => p.trim())
        .filter(Boolean)
        .map((kv) => {
            const idx = kv.indexOf('=');
            if (idx === -1) return { name: kv, value: '' };
            return { name: kv.slice(0, idx), value: kv.slice(idx + 1) };
        });
}
