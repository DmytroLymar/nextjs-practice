import type { Account, Category, RecordItem, Row } from './types';

export function toRow(rec: RecordItem, accounts: Account[], categories: Category[]): Row {
    const c = categories.find((x) => x.id === rec.categoryId);

    return {
        id: rec.id,
        date: rec.date,
        amount: Number(rec.amount),
        type: rec.type,
        accountId: rec.accountId,
        categoryName: c?.name ?? '—',
        note: rec.note ?? ''
    };
}
