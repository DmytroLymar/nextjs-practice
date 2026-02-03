import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import type { Database } from '@/src/lib/supabase.types';

export async function POST(request: Request) {
    const { email, password } = (await request.json()) as { email: string; password: string };

    const cookieStore = await cookies();

    const supabase = createServerClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll: () => cookieStore.getAll(),
                setAll: (cookiesToSet) => {
                    cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
                }
            }
        }
    );

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
        return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }
    const userId = data.user?.id ?? null;
    const hasSession = !!data.session;

    return NextResponse.json({ ok: true, userId, hasSession });
}
