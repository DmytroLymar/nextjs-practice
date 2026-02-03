'use client';

import * as React from 'react';
import type { Account } from './types';
import { fetchAccountsAndRecords, createAccount, updateAccount, deleteAccount } from './api';
import { calcBalances } from './utils';

export function useAccounts() {
    const [accounts, setAccounts] = React.useState<Account[]>([]);
    const [balances, setBalances] = React.useState<Record<string, number>>({});
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const { accounts, records } = await fetchAccountsAndRecords();
            setAccounts(accounts);
            setBalances(calcBalances(records));
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load');
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void load();
    }, [load]);

    const onCreate = React.useCallback(
        async (input: { name: string; currency: string }) => {
            setError(null);
            const created = await createAccount(input);
            setAccounts((prev) => [created, ...prev]);
            await load();
            return created;
        },
        [load]
    );

    const onUpdate = React.useCallback(
        async (id: string, input: { name?: string; currency?: string }) => {
            setError(null);
            const updated = await updateAccount(id, input);
            setAccounts((prev) => prev.map((a) => (a.id === id ? updated : a)));
            await load();
            return updated;
        },
        [load]
    );

    const onDelete = React.useCallback(
        async (id: string) => {
            setError(null);
            await deleteAccount(id);
            setAccounts((prev) => prev.filter((a) => a.id !== id));
            await load();
        },
        [load]
    );

    return { accounts, balances, loading, error, setError, load, onCreate, onUpdate, onDelete };
}
