import { gqlFetchClient } from '@/src/lib/gqlFetch.client';
import { Q_ACCOUNTS, Q_RECORDS_LITE, M_CREATE, M_UPDATE, M_DELETE } from './queries';
import type { Account, RecordLite, CreateAccountInput, UpdateAccountInput } from './types';

export async function fetchAccountsAndRecords() {
    const [a, r] = await Promise.all([
        gqlFetchClient<{ accounts: Account[] }>(Q_ACCOUNTS),
        gqlFetchClient<{ records: RecordLite[] }>(Q_RECORDS_LITE)
    ]);

    return { accounts: a.accounts ?? [], records: r.records ?? [] };
}

export async function createAccount(input: CreateAccountInput) {
    const data = await gqlFetchClient<{ createAccount: Account }, { input: CreateAccountInput }>(M_CREATE, { input });
    return data.createAccount;
}

export async function updateAccount(id: string, input: UpdateAccountInput) {
    const data = await gqlFetchClient<{ updateAccount: Account }, { id: string; input: UpdateAccountInput }>(M_UPDATE, {
        id,
        input
    });
    return data.updateAccount;
}

export async function deleteAccount(id: string) {
    const data = await gqlFetchClient<{ deleteAccount: boolean }, { id: string }>(M_DELETE, { id });
    return data.deleteAccount;
}
