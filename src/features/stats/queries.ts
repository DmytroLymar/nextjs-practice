export const Q_STATS = /* GraphQL */ `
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
