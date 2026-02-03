export const Q_RECORDS_LITE = /* GraphQL */ `
    query {
        records {
            accountId
            amount
            type
        }
    }
`;

export const Q_ACCOUNTS = /* GraphQL */ `
    query {
        accounts {
            id
            name
            currency
            createdAt
        }
    }
`;

export const M_CREATE = /* GraphQL */ `
    mutation ($input: CreateAccountInput!) {
        createAccount(input: $input) {
            id
            name
            currency
            createdAt
        }
    }
`;

export const M_UPDATE = /* GraphQL */ `
    mutation ($id: ID!, $input: UpdateAccountInput!) {
        updateAccount(id: $id, input: $input) {
            id
            name
            currency
            createdAt
        }
    }
`;

export const M_DELETE = /* GraphQL */ `
    mutation ($id: ID!) {
        deleteAccount(id: $id)
    }
`;
