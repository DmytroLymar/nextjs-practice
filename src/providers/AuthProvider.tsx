'use client';

import * as React from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabaseClient } from '@/src/lib/supabaseClient';

type AuthContextValue = {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    accessToken: string | null;
    signOut: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [session, setSession] = React.useState<Session | null>(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        let mounted = true;

        supabaseClient.auth.getSession().then(({ data }) => {
            if (!mounted) return;
            setSession(data.session ?? null);
            setIsLoading(false);
        });

        const { data: sub } = supabaseClient.auth.onAuthStateChange((_event, newSession) => {
            setSession(newSession);
            setIsLoading(false);
        });

        return () => {
            mounted = false;
            sub.subscription.unsubscribe();
        };
    }, []);

    const value: AuthContextValue = {
        session,
        user: session?.user ?? null,
        isLoading,
        accessToken: session?.access_token ?? null,
        signOut: async () => {
            await supabaseClient.auth.signOut();
        }
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = React.useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
    return ctx;
}
