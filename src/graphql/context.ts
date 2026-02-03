import { createServerClient, type CookieOptions } from '@supabase/ssr';
import type { Database } from '@/src/lib/supabase.types';
import { parseCookieHeader } from './cookies';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export type GraphqlContext = {
    supabase: ReturnType<typeof createServerClient<Database>>;
    // якщо захочеш потім реально сетити cookies у response headers
    setCookies: { name: string; value: string; options?: CookieOptions }[];
};

export async function buildContext(request: Request): Promise<GraphqlContext> {
    const cookiesIn = parseCookieHeader(request.headers.get('cookie'));
    const setCookies: { name: string; value: string; options?: CookieOptions }[] = [];

    const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
        cookies: {
            getAll: () => cookiesIn,
            setAll: (cookiesToSet) => {
                setCookies.push(...cookiesToSet);
            }
        }
    });

    return { supabase, setCookies };
}
