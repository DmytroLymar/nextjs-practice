// src/app/api/graphql/route.ts
import { createYoga, createSchema } from 'graphql-yoga';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/src/lib/supabase.types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type Context = {
    supabase: SupabaseClient<Database>;
};

const typeDefs = /* GraphQL */ `
    type Profile {
        userId: ID!
        fullName: String
        defaultCurrency: String!
        createdAt: String!
    }

    type Account {
        id: ID!
        name: String!
        currency: String!
        createdAt: String!
    }

    type Category {
        id: ID!
        name: String!
        createdAt: String!
    }

    type Record {
        id: ID!
        date: String!
        amount: Float!
        type: String!
        accountId: ID!
        categoryId: ID!
        note: String
        createdAt: String!
    }

    type Query {
        me: Profile
        accounts: [Account!]!
        categories: [Category!]!
        records: [Record!]!
    }

    input CreateAccountInput {
        name: String!
        currency: String
    }

    input CreateCategoryInput {
        name: String!
    }

    input CreateRecordInput {
        date: String!
        amount: Float!
        type: String!
        accountId: ID!
        categoryId: ID!
        note: String
    }

    type Mutation {
        createAccount(input: CreateAccountInput!): Account!
        createCategory(input: CreateCategoryInput!): Category!
        createRecord(input: CreateRecordInput!): Record!
    }
`;

type DbProfile = Database['public']['Tables']['profiles']['Row'];
type DbAccount = Database['public']['Tables']['accounts']['Row'];
type DbCategory = Database['public']['Tables']['categories']['Row'];
type DbRecord = Database['public']['Tables']['records']['Row'];

const mapProfile = (row: DbProfile) => ({
    userId: row.user_id,
    fullName: row.full_name,
    defaultCurrency: row.default_currency,
    createdAt: row.created_at
});

const mapAccount = (row: DbAccount) => ({
    id: row.id,
    name: row.name,
    currency: row.currency,
    createdAt: row.created_at
});

const mapCategory = (row: DbCategory) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at
});

const mapRecord = (row: DbRecord) => ({
    id: row.id,
    date: row.date,
    amount: Number(row.amount),
    type: row.type,
    accountId: row.account_id,
    categoryId: row.category_id,
    note: row.note,
    createdAt: row.created_at
});

function getAuthHeader(request: Request): string {
    return request.headers.get('authorization') ?? '';
}

const resolvers = {
    Query: {
        me: async (_: unknown, __: unknown, ctx: Context) => {
            const { data, error } = await ctx.supabase.from('profiles').select('*').maybeSingle();

            if (error || !data) return null;

            return mapProfile(data as DbProfile);
        },

        accounts: async (_: unknown, __: unknown, ctx: Context) => {
            const { data, error } = await ctx.supabase
                .from('accounts')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw new Error(error.message);
            return ((data ?? []) as DbAccount[]).map(mapAccount);
        },

        categories: async (_: unknown, __: unknown, ctx: Context) => {
            const { data, error } = await ctx.supabase
                .from('categories')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw new Error(error.message);
            return ((data ?? []) as DbCategory[]).map(mapCategory);
        },

        records: async (_: unknown, __: unknown, ctx: Context) => {
            const { data, error } = await ctx.supabase.from('records').select('*').order('date', { ascending: false });

            if (error) throw new Error(error.message);
            return ((data ?? []) as DbRecord[]).map(mapRecord);
        }
    },

    Mutation: {
        createAccount: async (
            _: unknown,
            args: { input: { name: string; currency?: string | null } },
            ctx: Context
        ) => {
            const payload: Database['public']['Tables']['accounts']['Insert'] = {
                name: args.input.name,
                currency: args.input.currency ?? 'UAH'
            };

            const { data, error } = await ctx.supabase.from('accounts').insert(payload).select('*').single<DbAccount>();

            if (error || !data) throw new Error(error?.message ?? 'Failed to create account');
            return mapAccount(data);
        },

        createCategory: async (_: unknown, args: { input: { name: string } }, ctx: Context) => {
            const payload: Database['public']['Tables']['categories']['Insert'] = {
                name: args.input.name
            };

            const { data, error } = await ctx.supabase
                .from('categories')
                .insert(payload)
                .select('*')
                .single<DbCategory>();

            if (error || !data) throw new Error(error?.message ?? 'Failed to create category');
            return mapCategory(data);
        },

        createRecord: async (
            _: unknown,
            args: {
                input: {
                    date: string;
                    amount: number;
                    type: 'income' | 'expense';
                    accountId: string;
                    categoryId: string;
                    note?: string | null;
                };
            },
            ctx: Context
        ) => {
            const payload: Database['public']['Tables']['records']['Insert'] = {
                date: args.input.date,
                amount: args.input.amount,
                type: args.input.type,
                account_id: args.input.accountId,
                category_id: args.input.categoryId,
                note: args.input.note ?? null
            };

            const { data, error } = await ctx.supabase.from('records').insert(payload).select('*').single<DbRecord>();

            if (error || !data) throw new Error(error?.message ?? 'Failed to create record');
            return mapRecord(data);
        }
    }
};

const yoga = createYoga({
    schema: createSchema({ typeDefs, resolvers }),
    graphqlEndpoint: '/api/graphql',
    fetchAPI: { Response, Request },

    context: async ({ request }): Promise<Context> => {
        const auth = getAuthHeader(request);

        const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
            global: {
                headers: auth ? { Authorization: auth } : {}
            }
        });

        return { supabase };
    }
});

export const GET = yoga;
export const POST = yoga;
