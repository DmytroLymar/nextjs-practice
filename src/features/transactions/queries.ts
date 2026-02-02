export const Q_TX = /* GraphQL */ `
    query {
        accounts {
            id
            name
            currency
        }
        categories {
            id
            name
        }
        records {
            id
            date
            amount
            type
            accountId
            categoryId
            note
        }
    }
`;

export const M_CREATE_CATEGORY = /* GraphQL */ `
    mutation ($input: CreateCategoryInput!) {
        createCategory(input: $input) {
            id
            name
        }
    }
`;

export const M_CREATE_RECORD = /* GraphQL */ `
    mutation ($input: CreateRecordInput!) {
        createRecord(input: $input) {
            id
            date
            amount
            type
            accountId
            categoryId
            note
            createdAt
        }
    }
`;

export const M_UPDATE_RECORD = /* GraphQL */ `
    mutation ($id: ID!, $input: UpdateRecordInput!) {
        updateRecord(id: $id, input: $input) {
            id
            date
            amount
            type
            accountId
            categoryId
            note
            createdAt
        }
    }
`;

export const M_DELETE_RECORD = /* GraphQL */ `
    mutation ($id: ID!) {
        deleteRecord(id: $id)
    }
`;
