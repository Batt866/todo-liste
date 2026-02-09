import { schema } from '@/src/lib/graphql/graphql.schema';
import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { getRequestContext } from '@cloudflare/next-on-pages';


export const runtime = 'edge';


const server = new ApolloServer({
  schema,
});


const handler = startServerAndCreateNextHandler(server, {
  context: async (req) => {
    const { env } = getRequestContext();
    return {
      req,
      env,
    };
  },
});

export { handler as GET, handler as POST };