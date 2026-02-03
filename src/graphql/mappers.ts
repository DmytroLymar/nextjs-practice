import type { DbAccount, DbCategory, DbRecord } from './dbTypes';

export const mapAccount = (row: DbAccount) => ({
    id: row.id,
    name: row.name,
    currency: row.currency,
    createdAt: row.created_at
});

export const mapCategory = (row: DbCategory) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at
});

export const mapRecord = (row: DbRecord) => ({
    id: row.id,
    date: row.date,
    amount: Number(row.amount),
    type: row.type,
    accountId: row.account_id,
    categoryId: row.category_id,
    note: row.note,
    createdAt: row.created_at
});
