'use client';

import * as React from 'react';
import { useStats } from '@/src/features/stats/useStats';
import { StatsFilters } from './StatsFilters';
import { StatsTotals } from './StatsTotals';
import { BalanceLineChart } from './charts/BalanceLineChart';
import { IncomeExpenseBarChart } from './charts/IncomeExpenseBarChart';
import { CategoryPieChart } from './charts/CategoryPieChart';

export function StatsPageClient() {
    const {
        accounts,
        selectedAccount,
        loading,
        error,

        accountId,
        setAccountId,
        from,
        setFrom,
        to,
        setTo,
        groupBy,
        setGroupBy,

        totals,
        balanceLine,
        incomeExpenseBar,
        pies,

        load
    } = useStats();

    const canRenderCharts = !loading && !!accountId;

    return (
        <div className='space-y-6'>
            <div className='flex items-start justify-between gap-4 flex-wrap'>
                <div>
                    <h1 className='text-2xl font-bold'>Statistics</h1>
                    <p className='text-sm text-zinc-600'>Filter by date + statistics for a specific account.</p>
                </div>

                <StatsFilters
                    accounts={accounts}
                    accountId={accountId}
                    setAccountId={setAccountId}
                    from={from}
                    setFrom={setFrom}
                    to={to}
                    setTo={setTo}
                    groupBy={groupBy}
                    setGroupBy={setGroupBy}
                />
            </div>

            {error && (
                <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700'>{error}</div>
            )}

            <StatsTotals loading={loading} totals={totals} onReload={() => void load()} />

            <div className='grid gap-4 lg:grid-cols-2'>
                <BalanceLineChart
                    canRender={canRenderCharts}
                    data={balanceLine}
                    title={`Account balance (${groupBy === 'day' ? 'daily' : 'monthly'}) ${selectedAccount?.currency ? `— ${selectedAccount.currency}` : ''}`}
                />

                <IncomeExpenseBarChart
                    canRender={canRenderCharts}
                    data={incomeExpenseBar}
                    title={`Income / Expenses (${groupBy === 'day' ? 'daily' : 'monthly'})`}
                />
            </div>

            <div className='grid gap-4 lg:grid-cols-2'>
                <CategoryPieChart
                    canRender={canRenderCharts}
                    data={pies.expensePie}
                    title='Expenses by category'
                    emptyText='No expenses'
                />
                <CategoryPieChart
                    canRender={canRenderCharts}
                    data={pies.incomePie}
                    title='Income by category'
                    emptyText='No income'
                />
            </div>
        </div>
    );
}
