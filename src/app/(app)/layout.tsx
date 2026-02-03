// src/app/(app)/layout.tsx
import { redirect } from 'next/navigation';
import { Providers } from '@/src/app/providers';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import type { Database } from '@/src/lib/supabase.types';
import { AppHeader } from '@/src/components/AppHeader';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();

    const supabase = createServerClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll: () => cookieStore.getAll(),
                setAll: (cookiesToSet) => {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
                    } catch {}
                }
            }
        }
    );

    const {
        data: { user }
    } = await supabase.auth.getUser();
    if (!user) redirect('/login');

    return (
        <Providers initialUser={{ id: user.id, email: user.email ?? null }}>
            <div className='min-h-screen bg-white'>
                <AppHeader />
                <main className='mx-auto max-w-5xl p-6'>{children}</main>
            </div>
        </Providers>
    );
}
