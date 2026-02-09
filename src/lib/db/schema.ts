import { D1Database } from '@cloudflare/workers-types';

interface Env {
  DB: D1Database;
}


const resolvers = {
  Query: {

    todos: async (_parent: any, _args: any, context: { env: Env }) => {

      const { results } = await context.env.DB.prepare('SELECT * FROM todos').all();
      return results;
    },
  },
};