export type Account = { id: string; name: string; currency: string };
export type Category = { id: string; name: string };

export type RecordType = 'income' | 'expense';

export type RecordItem = {
    id: string;
    date: string;
    amount: number;
    type: RecordType;
    accountId: string;
    categoryId: string;
    note?: string | null;
};

export type TxQueryData = {
    accounts: Account[];
    categories: Category[];
    records: RecordItem[];
};

export type Row = {
    id: string;
    date: string;
    amount: number;
    type: RecordType;
    accountId: string;
    categoryName: string;
    note: string;
};

export type GridChangeSet<TRow extends { id: string }> = {
    added?: ReadonlyArray<Partial<TRow>>;
    changed?: Record<string, Partial<TRow>>;
    deleted?: ReadonlyArray<string>;
};
