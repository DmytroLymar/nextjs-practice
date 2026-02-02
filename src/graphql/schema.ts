export const typeDefs = /* GraphQL */ `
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
        accounts: [Account!]!
        categories: [Category!]!
        records: [Record!]!
    }

    input CreateAccountInput {
        name: String!
        currency: String
    }

    input UpdateAccountInput {
        name: String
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

    input UpdateRecordInput {
        date: String
        amount: Float
        type: String
        accountId: ID
        categoryId: ID
        note: String
    }

    type Mutation {
        createAccount(input: CreateAccountInput!): Account!
        updateAccount(id: ID!, input: UpdateAccountInput!): Account!
        deleteAccount(id: ID!): Boolean!

        createCategory(input: CreateCategoryInput!): Category!

        createRecord(input: CreateRecordInput!): Record!
        updateRecord(id: ID!, input: UpdateRecordInput!): Record!
        deleteRecord(id: ID!): Boolean!
    }
`;
