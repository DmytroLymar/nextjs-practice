'use client';

import * as React from 'react';
import type { Account } from '@/src/features/accounts/types';
import { normalizeCurrency } from '@/src/features/accounts/utils';
import { useAccounts } from '@/src/features/accounts/useAccounts';
import { AccountsTable } from './AccountsTable';
import { AccountDialog } from './AccountDialog';

export function AccountsPageClient() {
    const { accounts, balances, loading, error, setError, onCreate, onUpdate, onDelete } = useAccounts();

    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [editing, setEditing] = React.useState<Account | null>(null);
    const [saving, setSaving] = React.useState(false);

    function openCreate() {
        setEditing(null);
        setDialogOpen(true);
    }

    function openEdit(a: Account) {
        setEditing(a);
        setDialogOpen(true);
    }

    async function handleSubmit(payload: { name: string; currency: string }) {
        setSaving(true);
        setError(null);

        const currency = normalizeCurrency(payload.currency);

        try {
            if (editing) {
                await onUpdate(editing.id, { name: payload.name, currency });
            } else {
                await onCreate({ name: payload.name, currency });
            }
            setDialogOpen(false);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Save failed');
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id: string) {
        const ok = confirm('Delete this account? (Transactions linked to it may break if you have FK constraints)');
        if (!ok) return;

        try {
            await onDelete(id);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Delete failed');
        }
    }

    return (
        <div className='space-y-4'>
            <div className='flex items-end justify-between gap-4'>
                <div>
                    <h1 className='text-2xl font-bold'>Accounts</h1>
                    <p className='text-sm text-zinc-600'>View, create, edit, and delete invoices.</p>
                </div>

                <button
                    onClick={openCreate}
                    className='rounded-md bg-black px-3 py-2 text-white text-sm disabled:opacity-60'
                    disabled={loading}
                >
                    + Add account
                </button>
            </div>

            {error && (
                <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700'>{error}</div>
            )}

            <section className='rounded-xl border p-4'>
                {loading ? (
                    <div className='text-sm text-zinc-500'>Loading…</div>
                ) : accounts.length === 0 ? (
                    <div className='text-sm text-zinc-600'>No accounts. Create the first one. 🙂</div>
                ) : (
                    <AccountsTable accounts={accounts} balances={balances} onEdit={openEdit} onDelete={handleDelete} />
                )}
            </section>

            <AccountDialog
                open={dialogOpen}
                editing={editing}
                saving={saving}
                initialName={editing?.name ?? ''}
                initialCurrency={editing?.currency ?? 'UAH'}
                onClose={() => setDialogOpen(false)}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
