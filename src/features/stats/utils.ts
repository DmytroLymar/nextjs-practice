import type { Dayjs } from 'dayjs';
import type { GroupBy, RecordItem } from './types';

export const PALETTE = ['#2563eb', '#16a34a', '#dc2626', '#f59e0b', '#7c3aed', '#0d9488', '#db2777', '#4b5563'];

export function pickColors(count: number) {
    return Array.from({ length: count }, (_, i) => PALETTE[i % PALETTE.length]);
}

export function iso(d: Dayjs) {
    return d.format('YYYY-MM-DD');
}

export function clampRange(records: RecordItem[], fromISO: string, toISO: string) {
    return records.filter((r) => r.date >= fromISO && r.date <= toISO);
}

export function groupKey(dateISO: string, groupBy: GroupBy) {
    return groupBy === 'month' ? dateISO.slice(0, 7) : dateISO;
}

export function aggregateByPeriod(records: RecordItem[], groupBy: GroupBy) {
    const income = new Map<string, number>();
    const expense = new Map<string, number>();

    for (const r of records) {
        const k = groupKey(r.date, groupBy);
        const m = r.type === 'income' ? income : expense;
        m.set(k, (m.get(k) ?? 0) + Number(r.amount));
    }

    const keys = Array.from(new Set([...income.keys(), ...expense.keys()])).sort();
    return { keys, income, expense };
}

export function buildBalanceSeries(keys: string[], income: Map<string, number>, expense: Map<string, number>) {
    let running = 0;
    return keys.map((k) => {
        running += (income.get(k) ?? 0) - (expense.get(k) ?? 0);
        return running;
    });
}

export function calcTotals(records: RecordItem[]) {
    let income = 0;
    let expense = 0;
    for (const r of records) {
        if (r.type === 'income') income += Number(r.amount);
        else expense += Number(r.amount);
    }
    return { income, expense, net: income - expense };
}
