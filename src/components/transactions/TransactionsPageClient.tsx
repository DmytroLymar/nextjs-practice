'use client';

import * as React from 'react';
import { useTransactions } from '@/src/features/transactions/useTransactions';
import { TransactionsGrid } from './TransactionsGrid';
import type { GridChangeSet, Row } from '@/src/features/transactions/types';

export function TransactionsPageClient() {
    const { accounts, rows, loading, error, commitChangesAsync } = useTransactions();

    const onCommit = React.useCallback(
        (cs: GridChangeSet<Row>) => {
            void commitChangesAsync(cs);
        },
        [commitChangesAsync]
    );

    return (
        <div className='space-y-4'>
            <div>
                <h1 className='text-2xl font-bold'>Transactions</h1>
            </div>

            {error && (
                <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700'>{error}</div>
            )}

            <div className='rounded-xl border p-3'>
                {loading ? (
                    <div className='text-sm text-zinc-500 p-2'>Loading…</div>
                ) : (
                    <TransactionsGrid rows={rows} accounts={accounts} onCommit={onCommit} />
                )}
            </div>
        </div>
    );
}
