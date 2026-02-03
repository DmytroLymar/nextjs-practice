// src/app/providers.tsx
'use client';

import * as React from 'react';
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { AuthProvider } from '@/src/providers/AuthProvider';

type AuthUser = { id: string; email: string | null };

const theme = createTheme({});

export function Providers({ children, initialUser }: { children: React.ReactNode; initialUser: AuthUser | null }) {
    return (
        <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <CssBaseline />
                    <AuthProvider initialUser={initialUser}>{children}</AuthProvider>
                </LocalizationProvider>
            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}
