'use client';

import * as React from 'react';
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { AuthProvider } from '../providers/AuthProvider';

const theme = createTheme({});

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <AuthProvider>{children}</AuthProvider>
            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}
