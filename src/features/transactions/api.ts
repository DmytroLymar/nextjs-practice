import { gqlFetchClient } from '@/src/lib/gqlFetch.client';
import { Q_TX, M_CREATE_CATEGORY, M_CREATE_RECORD, M_UPDATE_RECORD, M_DELETE_RECORD } from './queries';
import type { Category, RecordItem, TxQueryData } from './types';

export async function fetchTx() {
    return gqlFetchClient<TxQueryData>(Q_TX);
}

export async function createCategory(name: string) {
    const data = await gqlFetchClient<{ createCategory: Category }, { input: { name: string } }>(M_CREATE_CATEGORY, {
        input: { name }
    });
    return data.createCategory;
}

export async function createRecord(input: {
    date: string;
    amount: number;
    type: 'income' | 'expense';
    accountId: string;
    categoryId: string;
    note?: string | null;
}) {
    const data = await gqlFetchClient<{ createRecord: RecordItem }, { input: typeof input }>(M_CREATE_RECORD, {
        input
    });
    return data.createRecord;
}

export async function updateRecord(
    id: string,
    input: Partial<{
        date: string;
        amount: number;
        type: 'income' | 'expense';
        accountId: string;
        categoryId: string;
        note?: string | null;
    }>
) {
    const data = await gqlFetchClient<{ updateRecord: RecordItem }, { id: string; input: typeof input }>(
        M_UPDATE_RECORD,
        {
            id,
            input
        }
    );
    return data.updateRecord;
}

export async function deleteRecord(id: string) {
    const data = await gqlFetchClient<{ deleteRecord: boolean }, { id: string }>(M_DELETE_RECORD, { id });
    return data.deleteRecord;
}
