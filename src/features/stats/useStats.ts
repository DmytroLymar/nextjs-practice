'use client';

import * as React from 'react';
import dayjs from 'dayjs';
import type { Account, Category, GroupBy, RecordItem } from './types';
import { fetchStats } from './api';
import { aggregateByPeriod, buildBalanceSeries, calcTotals, clampRange, iso, pickColors } from './utils';

export function useStats() {
    const [accounts, setAccounts] = React.useState<Account[]>([]);
    const [categories, setCategories] = React.useState<Category[]>([]);
    const [records, setRecords] = React.useState<RecordItem[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    // filters
    const [accountId, setAccountId] = React.useState<string>('');
    const [from, setFrom] = React.useState(() => dayjs().startOf('month'));
    const [to, setTo] = React.useState(() => dayjs());
    const [groupBy, setGroupBy] = React.useState<GroupBy>('day');

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchStats();
            setAccounts(data.accounts ?? []);
            setCategories(data.categories ?? []);
            setRecords(data.records ?? []);

            setAccountId((prev) => prev || data.accounts?.[0]?.id || '');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load');
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void load();
    }, [load]);

    const categoryNameById = React.useMemo(() => {
        const m = new Map<string, string>();
        for (const c of categories) m.set(c.id, c.name);
        return m;
    }, [categories]);

    const selectedAccount = React.useMemo(
        () => accounts.find((a) => a.id === accountId) ?? null,
        [accounts, accountId]
    );

    const filtered = React.useMemo(() => {
        if (!accountId) return [];
        const fromISO = iso(from);
        const toISO = iso(to);
        return clampRange(records, fromISO, toISO).filter((r) => r.accountId === accountId);
    }, [records, accountId, from, to]);

    const periodAgg = React.useMemo(() => aggregateByPeriod(filtered, groupBy), [filtered, groupBy]);

    const balanceLine = React.useMemo(() => {
        const { keys, income, expense } = periodAgg;
        const points = buildBalanceSeries(keys, income, expense);

        return {
            labels: keys,
            datasets: [
                {
                    label: `Balance (${selectedAccount?.currency ?? ''})`,
                    data: points,
                    tension: 0.25,
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.15)',
                    fill: true,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }
            ]
        };
    }, [periodAgg, selectedAccount]);

    const incomeExpenseBar = React.useMemo(() => {
        const { keys, income, expense } = periodAgg;

        return {
            labels: keys,
            datasets: [
                { label: 'Income', data: keys.map((k) => income.get(k) ?? 0), backgroundColor: '#16a34a' },
                { label: 'Expense', data: keys.map((k) => expense.get(k) ?? 0), backgroundColor: '#dc2626' }
            ]
        };
    }, [periodAgg]);

    const pies = React.useMemo(() => {
        const incomeMap = new Map<string, number>();
        const expenseMap = new Map<string, number>();

        for (const r of filtered) {
            const m = r.type === 'income' ? incomeMap : expenseMap;
            m.set(r.categoryId, (m.get(r.categoryId) ?? 0) + Number(r.amount));
        }

        function toPie(map: Map<string, number>, label: string) {
            const entries = Array.from(map.entries())
                .filter(([, v]) => v !== 0)
                .sort((a, b) => b[1] - a[1]);

            const labels = entries.map(([catId]) => categoryNameById.get(catId) ?? '—');
            const data = entries.map(([, v]) => v);
            const colors = pickColors(data.length);

            return {
                labels,
                datasets: [{ label, data, backgroundColor: colors, borderColor: '#ffffff', borderWidth: 1 }]
            };
        }

        return {
            incomePie: toPie(incomeMap, 'Income by category'),
            expensePie: toPie(expenseMap, 'Expense by category')
        };
    }, [filtered, categoryNameById]);

    const totals = React.useMemo(() => calcTotals(filtered), [filtered]);

    return {
        // data
        accounts,
        selectedAccount,
        loading,
        error,

        // filters
        accountId,
        setAccountId,
        from,
        setFrom,
        to,
        setTo,
        groupBy,
        setGroupBy,

        // computed
        totals,
        balanceLine,
        incomeExpenseBar,
        pies,

        // actions
        load
    };
}
