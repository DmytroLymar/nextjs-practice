import { createYoga, createSchema } from 'graphql-yoga';
import { typeDefs } from '@/src/graphql/schema';
import { resolvers } from '@/src/graphql/resolvers';
import { buildContext } from '@/src/graphql/context';

const yoga = createYoga({
    schema: createSchema({ typeDefs, resolvers }),
    graphqlEndpoint: '/api/graphql',
    fetchAPI: { Response, Request },
    context: async ({ request }) => buildContext(request)
});

export const GET = yoga;
export const POST = yoga;
