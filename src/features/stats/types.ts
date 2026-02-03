export type Account = { id: string; name: string; currency: string };
export type Category = { id: string; name: string };

export type RecordItem = {
    id: string;
    date: string; // YYYY-MM-DD
    amount: number;
    type: 'income' | 'expense';
    accountId: string;
    categoryId: string;
    note?: string | null;
};

export type GroupBy = 'day' | 'month';

export type StatsQueryData = {
    accounts: Account[];
    categories: Category[];
    records: RecordItem[];
};
