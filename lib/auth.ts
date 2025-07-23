import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from '@/db';
import { type NextAuthOptions } from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const authOptions: NextAuthOptions = {
  adapter: DrizzleAdapter(db),
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async session({ session, token }) {
      // ✅ Attach user id to session object
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
};
