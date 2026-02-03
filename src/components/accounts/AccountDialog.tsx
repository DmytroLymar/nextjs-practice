'use client';

import * as React from 'react';
import { normalizeCurrency, validateCurrency } from '@/src/features/accounts/utils';
import type { Account } from '@/src/features/accounts/types';

type Props = {
    open: boolean;
    editing: Account | null;
    saving: boolean;

    initialName: string;
    initialCurrency: string;

    onClose: () => void;
    onSubmit: (payload: { name: string; currency: string }) => void;
};

export function AccountDialog({ open, editing, saving, initialName, initialCurrency, onClose, onSubmit }: Props) {
    const [name, setName] = React.useState(initialName);
    const [currency, setCurrency] = React.useState(initialCurrency);

    React.useEffect(() => {
        if (!open) return;
        setName(initialName);
        setCurrency(initialCurrency);
    }, [open, initialName, initialCurrency]);

    const currencyError = validateCurrency(currency);

    if (!open) return null;

    return (
        <div className='fixed inset-0 bg-black/30 flex items-center justify-center p-4'>
            <div className='w-full max-w-md rounded-xl bg-white border p-4 space-y-3'>
                <div className='flex items-center justify-between gap-2'>
                    <h2 className='font-semibold'>{editing ? 'Edit account' : 'Create account'}</h2>
                    <button onClick={onClose} className='text-zinc-500'>
                        ✕
                    </button>
                </div>

                <label className='block space-y-1'>
                    <span className='text-sm text-zinc-600'>Name</span>
                    <input
                        className='w-full rounded-md border px-3 py-2'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Cash / Card / etc'
                    />
                </label>

                <label className='block space-y-1'>
                    <span className='text-sm text-zinc-600'>Currency</span>
                    <input
                        className='w-full rounded-md border px-3 py-2'
                        value={currency}
                        onChange={(e) => setCurrency(normalizeCurrency(e.target.value))}
                        placeholder='UAH'
                    />
                </label>
                {currencyError && <p className='text-xs text-red-600'>{currencyError}</p>}

                <div className='flex justify-end gap-2 pt-2'>
                    <button className='rounded-md border px-3 py-2 text-sm' onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className='rounded-md bg-black px-3 py-2 text-white text-sm disabled:opacity-60'
                        onClick={() => onSubmit({ name, currency })}
                        disabled={saving || !name.trim() || !!currencyError}
                    >
                        {saving ? 'Saving…' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
}
