export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Relationship = {
    foreignKeyName: string;
    columns: string[];
    referencedRelation: string;
    referencedColumns: string[];
};

export type Database = {
    public: {
        Tables: {
            profiles: {
                Row: {
                    user_id: string;
                    full_name: string | null;
                    default_currency: string;
                    created_at: string;
                };
                Insert: {
                    user_id: string;
                    full_name?: string | null;
                    default_currency?: string;
                    created_at?: string;
                };
                Update: {
                    full_name?: string | null;
                    default_currency?: string;
                };
                Relationships: Relationship[];
            };

            accounts: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    currency: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id?: string;
                    name: string;
                    currency?: string;
                    created_at?: string;
                };
                Update: {
                    name?: string;
                    currency?: string;
                };
                Relationships: Relationship[];
            };

            categories: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id?: string;
                    name: string;
                    created_at?: string;
                };
                Update: {
                    name?: string;
                };
                Relationships: Relationship[];
            };

            records: {
                Row: {
                    id: string;
                    user_id: string;
                    account_id: string;
                    category_id: string;
                    date: string;
                    amount: string;
                    type: 'income' | 'expense';
                    note: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id?: string;
                    account_id: string;
                    category_id: string;
                    date: string;
                    amount: number;
                    type: 'income' | 'expense';
                    note?: string | null;
                    created_at?: string;
                };
                Update: {
                    account_id?: string;
                    category_id?: string;
                    date?: string;
                    amount?: number;
                    type?: 'income' | 'expense';
                    note?: string | null;
                };
                Relationships: Relationship[];
            };
        };

        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
        CompositeTypes: Record<string, never>;
    };
};
