import { createYoga, createSchema } from 'graphql-yoga';

type Category = { id: string; name: string };
type RecordItem = {
    id: string;
    date: string;
    amount: number;
    type: 'income' | 'expense';
    categoryId: string;
    note?: string | null;
};

const categories: Category[] = [
    { id: 'c1', name: 'Food' },
    { id: 'c2', name: 'Transport' }
];

const records: RecordItem[] = [
    { id: 'r1', date: '2026-01-01', amount: 120, type: 'expense', categoryId: 'c1', note: 'Groceries' },
    { id: 'r2', date: '2026-01-02', amount: 300, type: 'income', categoryId: 'c2', note: 'Salary part' }
];

const typeDefs = /* GraphQL */ `
    type Category {
        id: ID!
        name: String!
    }

    type Record {
        id: ID!
        date: String!
        amount: Float!
        type: String!
        categoryId: ID!
        note: String
    }

    type Query {
        categories: [Category!]!
        records: [Record!]!
    }

    input CreateRecordInput {
        date: String!
        amount: Float!
        type: String!
        categoryId: ID!
        note: String
    }

    type Mutation {
        createRecord(input: CreateRecordInput!): Record!
    }
`;

const resolvers = {
    Query: {
        categories: () => categories,
        records: () => records
    },
    Mutation: {
        createRecord: (_: unknown, args: { input: Omit<RecordItem, 'id'> }) => {
            const newRec: RecordItem = { id: crypto.randomUUID(), ...args.input };
            records.push(newRec);
            return newRec;
        }
    }
};

const yoga = createYoga({
    schema: createSchema({ typeDefs, resolvers }),
    graphqlEndpoint: '/api/graphql',
    fetchAPI: { Response, Request }
});

export const GET = yoga;
export const POST = yoga;
