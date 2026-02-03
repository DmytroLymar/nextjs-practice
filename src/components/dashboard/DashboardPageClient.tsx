'use client';

import * as React from 'react';
import { gqlFetchClient } from '@/src/lib/gqlFetch.client';

type Account = { id: string; name: string; currency: string; balance?: number | null };

type RecordType = 'income' | 'expense';

type RecordItem = {
    id: string;
    date: string; // YYYY-MM-DD
    amount: number;
    type: RecordType;
    accountId: string;
    categoryId: string;
    note?: string | null;
};

type Category = { id: string; name: string };

type DashboardData = {
    accounts: Account[];
    categories: Category[];
    records: RecordItem[];
};

const Q_DASHBOARD = /* GraphQL */ `
    query {
        accounts {
            id
            name
            currency
        }
        categories {
            id
            name
        }
        records {
            id
            date
            amount
            type
            accountId
            categoryId
            note
        }
    }
`;

function money(amount: number, currency: string) {
    try {
        return new Intl.NumberFormat('uk-UA', { style: 'currency', currency }).format(amount);
    } catch {
        return `${amount} ${currency}`;
    }
}

function recordSign(r: RecordItem) {
    return r.type === 'income' ? 1 : -1;
}

export function DashboardPageClient() {
    const [accounts, setAccounts] = React.useState<Account[]>([]);
    const [categories, setCategories] = React.useState<Category[]>([]);
    const [records, setRecords] = React.useState<RecordItem[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    async function load() {
        setLoading(true);
        setError(null);
        try {
            const data = await gqlFetchClient<DashboardData>(Q_DASHBOARD);

            setAccounts(data.accounts ?? []);
            setCategories(data.categories ?? []);
            setRecords(data.records ?? []);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load');
        } finally {
            setLoading(false);
        }
    }

    React.useEffect(() => {
        void load();
    }, []);

    // 5 останніх операцій (за датою, потім за id як fallback)
    const last5 = React.useMemo(() => {
        return [...records]
            .sort((a, b) => {
                const d = b.date.localeCompare(a.date);
                if (d !== 0) return d;
                return b.id.localeCompare(a.id);
            })
            .slice(0, 5);
    }, [records]);

    // Баланс по рахунку:
    // 1) якщо бекенд вже повертає accounts.balance — використовуємо його
    // 2) інакше рахуємо по records (income +, expense -)
    const balances = React.useMemo(() => {
        const hasBalanceField = accounts.some((a) => typeof a.balance === 'number');

        if (hasBalanceField) {
            return accounts.map((a) => ({
                accountId: a.id,
                name: a.name,
                currency: a.currency,
                balance: Number(a.balance ?? 0)
            }));
        }

        const map = new Map<string, number>();
        for (const r of records) {
            map.set(r.accountId, (map.get(r.accountId) ?? 0) + recordSign(r) * Number(r.amount ?? 0));
        }

        return accounts.map((a) => ({
            accountId: a.id,
            name: a.name,
            currency: a.currency,
            balance: map.get(a.id) ?? 0
        }));
    }, [accounts, records]);

    function accountLabel(accountId: string) {
        const a = accounts.find((x) => x.id === accountId);
        return a ? `${a.name} (${a.currency})` : '—';
    }

    function categoryLabel(categoryId: string) {
        const c = categories.find((x) => x.id === categoryId);
        return c?.name ?? '—';
    }

    return (
        <div className='space-y-6'>
            <div>
                <h1 className='text-2xl font-bold'>Dashboard</h1>
                <p className='text-sm text-zinc-500'>Баланс по рахунках + останні операції</p>
            </div>

            {error && (
                <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700'>{error}</div>
            )}

            <div className='rounded-xl border p-4'>
                <div className='mb-3 font-semibold'>Баланс по рахунках</div>

                {loading ? (
                    <div className='text-sm text-zinc-500'>Loading…</div>
                ) : balances.length === 0 ? (
                    <div className='text-sm text-zinc-500'>Немає рахунків. Спочатку створи рахунок.</div>
                ) : (
                    <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
                        {balances.map((b) => (
                            <div key={b.accountId} className='rounded-xl border p-3'>
                                <div className='text-sm text-zinc-500'>{b.name}</div>
                                <div className='mt-1 text-xl font-bold'>{money(b.balance, b.currency)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className='rounded-xl border p-4'>
                <div className='mb-3 font-semibold'>Останні 5 операцій</div>

                {loading ? (
                    <div className='text-sm text-zinc-500'>Loading…</div>
                ) : last5.length === 0 ? (
                    <div className='text-sm text-zinc-500'>Поки що немає операцій.</div>
                ) : (
                    <div className='divide-y'>
                        {last5.map((r) => {
                            const sign = r.type === 'income' ? '+' : '-';
                            const a = accounts.find((x) => x.id === r.accountId);
                            const currency = a?.currency ?? 'UAH';

                            return (
                                <div key={r.id} className='flex items-start justify-between gap-4 py-3'>
                                    <div>
                                        <div className='font-medium'>
                                            {categoryLabel(r.categoryId)}
                                            <span className='ml-2 text-xs text-zinc-500'>{r.date}</span>
                                        </div>
                                        <div className='text-sm text-zinc-500'>{accountLabel(r.accountId)}</div>
                                        {r.note ? <div className='text-sm text-zinc-600'>{r.note}</div> : null}
                                    </div>

                                    <div className='text-right'>
                                        <div className='font-bold'>
                                            {sign}
                                            {money(Number(r.amount ?? 0), currency)}
                                        </div>
                                        <div className='text-xs text-zinc-500 capitalize'>{r.type}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
