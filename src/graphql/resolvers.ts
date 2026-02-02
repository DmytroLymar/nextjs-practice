import type { GraphqlContext } from './context';
import type {
    InsertAccount,
    UpdateAccount,
    InsertCategory,
    InsertRecord,
    UpdateRecord,
    DbAccount,
    DbCategory,
    DbRecord
} from './dbTypes';
import { mapAccount, mapCategory, mapRecord } from './mappers';

type RecordTypeGql = 'income' | 'expense';

type SupabaseResult<T> = { data: T | null; error: { message: string } | null };

export async function singleOrThrow<T>(query: PromiseLike<SupabaseResult<T>>, fallback: string): Promise<T> {
    const { data, error } = await query;
    if (error || !data) throw new Error(error?.message ?? fallback);
    return data;
}

export async function okOrThrow(
    query: PromiseLike<{ error: { message: string } | null }>,
    fallback: string
): Promise<void> {
    const { error } = await query;
    if (error) throw new Error(error.message ?? fallback);
}

async function throwIfError(promise: Promise<{ error: { message: string } | null }>) {
    const { error } = await promise;
    if (error) throw new Error(error.message);
}

export const resolvers = {
    Query: {
        accounts: async (_: unknown, __: unknown, ctx: GraphqlContext) => {
            const { data, error } = await ctx.supabase
                .from('accounts')
                .select('*')
                .order('created_at', { ascending: false });
            if (error) throw new Error(error.message);
            return ((data ?? []) as DbAccount[]).map(mapAccount);
        },

        categories: async (_: unknown, __: unknown, ctx: GraphqlContext) => {
            const { data, error } = await ctx.supabase
                .from('categories')
                .select('*')
                .order('created_at', { ascending: false });
            if (error) throw new Error(error.message);
            return ((data ?? []) as DbCategory[]).map(mapCategory);
        },

        records: async (_: unknown, __: unknown, ctx: GraphqlContext) => {
            const { data, error } = await ctx.supabase.from('records').select('*').order('date', { ascending: false });
            if (error) throw new Error(error.message);
            return ((data ?? []) as DbRecord[]).map(mapRecord);
        }
    },

    Mutation: {
        createAccount: async (
            _: unknown,
            args: { input: { name: string; currency?: string | null } },
            ctx: GraphqlContext
        ) => {
            const payload: InsertAccount = {
                name: args.input.name,
                currency: args.input.currency ?? 'UAH'
            };

            const row = await singleOrThrow(
                ctx.supabase.from('accounts').insert(payload).select('*').maybeSingle<DbAccount>(),
                'Failed to create account'
            );

            return mapAccount(row);
        },

        updateAccount: async (
            _: unknown,
            args: { id: string; input: { name?: string | null; currency?: string | null } },
            ctx: GraphqlContext
        ) => {
            const patch: UpdateAccount = {};
            if (args.input.name != null) patch.name = args.input.name;
            if (args.input.currency != null) patch.currency = args.input.currency;

            const row = await singleOrThrow(
                ctx.supabase.from('accounts').update(patch).eq('id', args.id).select('*').single<DbAccount>(),
                'Failed to update account'
            );

            return mapAccount(row);
        },

        deleteAccount: async (_: unknown, args: { id: string }, ctx: GraphqlContext) => {
            await okOrThrow(ctx.supabase.from('accounts').delete().eq('id', args.id), 'Failed to delete account');
            return true;
        },

        createCategory: async (_: unknown, args: { input: { name: string } }, ctx: GraphqlContext) => {
            const name = args.input.name.trim();
            if (!name) throw new Error('Category name is required');

            const { data: existing, error: exErr } = await ctx.supabase
                .from('categories')
                .select('*')
                .ilike('name', name)
                .maybeSingle();

            if (exErr) throw new Error(exErr.message);
            if (existing) return mapCategory(existing as DbCategory);

            const payload: InsertCategory = { name };

            const row = await singleOrThrow(
                ctx.supabase.from('categories').insert(payload).select('*').single<DbCategory>(),
                'Failed to create category'
            );

            return mapCategory(row);
        },

        createRecord: async (
            _: unknown,
            args: {
                input: {
                    date: string;
                    amount: number;
                    type: RecordTypeGql;
                    accountId: string;
                    categoryId: string;
                    note?: string | null;
                };
            },
            ctx: GraphqlContext
        ) => {
            const payload: InsertRecord = {
                date: args.input.date,
                amount: args.input.amount,
                type: args.input.type,
                account_id: args.input.accountId,
                category_id: args.input.categoryId,
                note: args.input.note ?? null
            };

            const row = await singleOrThrow(
                ctx.supabase.from('records').insert(payload).select('*').single<DbRecord>(),
                'Failed to create record'
            );

            return mapRecord(row);
        },

        updateRecord: async (
            _: unknown,
            args: {
                id: string;
                input: {
                    date?: string | null;
                    amount?: number | null;
                    type?: RecordTypeGql | null;
                    accountId?: string | null;
                    categoryId?: string | null;
                    note?: string | null;
                };
            },
            ctx: GraphqlContext
        ) => {
            const patch: UpdateRecord = {};
            if (args.input.date != null) patch.date = args.input.date;
            if (args.input.amount != null) patch.amount = args.input.amount;
            if (args.input.type != null) patch.type = args.input.type;
            if (args.input.accountId != null) patch.account_id = args.input.accountId;
            if (args.input.categoryId != null) patch.category_id = args.input.categoryId;
            if (args.input.note !== undefined) patch.note = args.input.note ?? null;

            const row = await singleOrThrow(
                ctx.supabase.from('records').update(patch).eq('id', args.id).select('*').single<DbRecord>(),
                'Failed to update record'
            );

            return mapRecord(row);
        },

        deleteRecord: async (_: unknown, args: { id: string }, ctx: GraphqlContext) => {
            await throwIfError(ctx.supabase.from('records').delete().eq('id', args.id));
            return true;
        }
    }
};
