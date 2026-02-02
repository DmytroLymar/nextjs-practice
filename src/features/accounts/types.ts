export type Account = { id: string; name: string; currency: string; createdAt: string };
export type RecordType = 'income' | 'expense';
export type RecordLite = { accountId: string; amount: number; type: RecordType };

export type CreateAccountInput = { name: string; currency: string };
export type UpdateAccountInput = { name?: string; currency?: string };
