'use client';

import * as React from 'react';
import type { Account, Category, GridChangeSet, Row } from './types';
import { fetchTx, createCategory, createRecord, updateRecord, deleteRecord } from './api';
import { toRow } from './mappers';
import { todayISO } from './utils';

export function useTransactions() {
    const [accounts, setAccounts] = React.useState<Account[]>([]);
    const [categories, setCategories] = React.useState<Category[]>([]);
    const [rows, setRows] = React.useState<Row[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchTx();
            setAccounts(data.accounts ?? []);
            setCategories(data.categories ?? []);
            setRows((data.records ?? []).map((r) => toRow(r, data.accounts ?? [], data.categories ?? [])));
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load');
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void load();
    }, [load]);

    const ensureCategoryByName = React.useCallback(
        async (nameRaw: string): Promise<Category> => {
            const name = nameRaw.trim();
            if (!name) throw new Error('Category is required');

            const existing = categories.find((c) => c.name.toLowerCase() === name.toLowerCase());
            if (existing) return existing;

            const created = await createCategory(name);
            setCategories((prev) => [created, ...prev]);
            return created;
        },
        [categories]
    );

    const commitChangesAsync = React.useCallback(
        async (changeSet: GridChangeSet<Row>) => {
            const { added, changed, deleted } = changeSet;
            setError(null);

            try {
                // ADD
                if (added?.length) {
                    const a0 = accounts[0];
                    if (!a0) throw new Error('Create at least one account first');

                    const draft = added[0] ?? {};
                    const date = String(draft.date ?? todayISO());
                    const type = (draft.type ?? 'expense') as 'income' | 'expense';
                    const amount = Number(draft.amount ?? 0);
                    const accountId = String(draft.accountId ?? a0.id);
                    const note = String(draft.note ?? '');

                    const cat = await ensureCategoryByName(String(draft.categoryName ?? ''));

                    await createRecord({ date, type, amount, accountId, categoryId: cat.id, note });
                    await load();
                }

                // UPDATE
                if (changed) {
                    for (const id of Object.keys(changed)) {
                        const patch = changed[id];
                        if (!patch) continue;

                        const input: Partial<{
                            date: string;
                            amount: number;
                            type: 'income' | 'expense';
                            accountId: string;
                            categoryId: string;
                            note?: string | null;
                        }> = {};

                        if (patch.date != null) input.date = String(patch.date);
                        if (patch.type != null) input.type = patch.type;
                        if (patch.amount != null) input.amount = Number(patch.amount);
                        if (patch.accountId != null) input.accountId = String(patch.accountId);
                        if (patch.note != null) input.note = String(patch.note);

                        if (patch.categoryName != null) {
                            const cat = await ensureCategoryByName(String(patch.categoryName));
                            input.categoryId = cat.id;
                        }

                        await updateRecord(id, input);
                    }
                    await load();
                }

                // DELETE
                if (deleted?.length) {
                    for (const id of deleted) {
                        await deleteRecord(id);
                    }
                    await load();
                }
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Save failed');
            }
        },
        [accounts, ensureCategoryByName, load]
    );

    return { accounts, categories, rows, loading, error, setError, load, commitChangesAsync };
}
