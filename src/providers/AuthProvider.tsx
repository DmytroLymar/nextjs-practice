'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

type AuthUser = { id: string; email: string | null };

type AuthContextValue = {
    user: AuthUser | null;
    isLoading: boolean;
    signOut: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children, initialUser }: { children: React.ReactNode; initialUser: AuthUser | null }) {
    const router = useRouter();
    const [user, setUser] = React.useState<AuthUser | null>(initialUser);
    const [isLoading, setIsLoading] = React.useState(false);

    async function signOut() {
        setIsLoading(true);
        await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'include'
        });
        setUser(null);
        setIsLoading(false);
        router.replace('/login');
        router.refresh();
    }

    return <AuthContext.Provider value={{ user, isLoading, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = React.useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
    return ctx;
}
